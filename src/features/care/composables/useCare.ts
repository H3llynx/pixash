import { FirebaseError } from "firebase/app";
import { computed, reactive, ref, type Ref } from "vue";
import { addLog, addLump, addTreatment, addVaccine, addVet, addVetVisit, deleteLog, deleteLump, deleteTreatment, deleteVaccine, deleteVet, deleteVisit, fetchPetLogs, fetchPetLumps, fetchPetTreatments, fetchPetVaccines, fetchPetVisits, fetchVets, saveVetOrder, updateLog, updateLump, updateTreatment, updateVaccine, updateVet, updateVetVisit } from "../../../services/care";
import { resetState } from "../../../utils";
import type { PetExtended } from "../../pets/types";
import { useAuth } from "../../user/composables/useAuth";
import type { Log, LogExtended, LumpExtended, LumpRecord, TreatmentExtended, TreatmentRecord, VaccineExtended, VaccineRecord, Vet, VetExtended, VisitExtended, VisitRecord } from "../types";
import { getCurrentWeight, getNextAntiparasitic, getNextVaccine, getNextVisit } from "../utils";

export const useCare = (pets: Ref<PetExtended[]>) => {
    const { user } = useAuth();
    const vets = ref<VetExtended[]>([]);
    const selectedVaccine = ref<VaccineExtended | null>(null);
    const selectedVisit = ref<VisitExtended | null>(null);
    const selectedVet = ref<VetExtended | null>(null);
    const selectedTreatment = ref<TreatmentExtended | null>(null)
    const selectedLog = ref<LogExtended | null>(null);
    const selectedLump = ref<LumpExtended | null>(null);

    const selectedAntiparasiticLog = computed(() => selectedLog.value?.type === "antiparasite" ? selectedLog.value : null);
    const selectedMedicationLog = computed(() => selectedLog.value?.type === "medication" ? selectedLog.value : null);
    const selectedOtherLog = computed(() => selectedLog.value?.type === "other" ? selectedLog.value : null);

    const loading = ref<boolean>(false);
    const vetLoading = ref<boolean>(false);
    const error = ref<string | null>(null);
    const isAddingCare = reactive({
        vet: false,
        vaccine: false,
        visit: false,
        antiparasitic: false,
        treatment: false,
        lump: false,
        weight: false,
        other: false,
    });
    const isUpdatingVet = ref<boolean>(false);
    const savingCareIds = reactive(new Set<string>());
    const savingNewLog = ref<boolean>(false);

    const vaccines = computed(() => pets.value.flatMap(pet => pet.vaccines || []));
    const vetVisits = computed(() => pets.value.flatMap(pet => pet.vetVisits || []));
    const logs = computed(() => pets.value.flatMap(pet => pet.logs || []));
    const treatments = computed(() => pets.value.flatMap(pet => pet.treatments || []));
    const lumps = computed(() => pets.value.flatMap(pet => pet.lumps || []));

    const selectVaccine = (vaccine: VaccineExtended | null) => {
        resetState(isAddingCare);
        selectedLog.value = null;
        selectedVisit.value = null;
        selectedTreatment.value = null;
        selectedVaccine.value = vaccine;
    };

    const selectVisit = (visit: VisitExtended | null) => {
        resetState(isAddingCare);
        selectedLog.value = null;
        selectedVaccine.value = null;
        selectedTreatment.value = null;
        selectedVisit.value = visit;
    };

    const selectTreatment = (treatment: TreatmentExtended | null) => {
        resetState(isAddingCare);
        selectedLog.value = null;
        selectedVaccine.value = null;
        selectedVisit.value = null;
        selectedTreatment.value = treatment;
    };

    const selectLog = (log: LogExtended | null) => {
        resetState(isAddingCare);
        selectedVaccine.value = null;
        selectedVisit.value = null;
        selectedTreatment.value = null;
        selectedLog.value = log;
    };

    const selectLump = (lumpId: string | null) => {
        resetState(isAddingCare);
        selectedVaccine.value = null;
        selectedVisit.value = null;
        selectedTreatment.value = null;
        selectedLog.value = null;
        selectedLump.value = lumps.value.find(lump => lump.id === lumpId) ?? null;
    };

    const resetCareState = () => {
        resetState(isAddingCare);
        selectLog(null);
        selectVaccine(null);
        selectVisit(null);
        selectLump(null);
        selectTreatment(null);
    };

    const handleHealthAction = async <T>(
        action: () => Promise<T>,
        onFinal?: () => void
    ) => {
        if (!user.value) {
            throw new Error("User is not authenticated");
        };
        error.value = null;
        try {
            return await action();
        } catch (e) {
            if (e instanceof FirebaseError) {
                error.value = e.message;
            } else {
                error.value = "An unexpected error occurred";
            }
            console.error(e)
            throw e;
        } finally {
            if (onFinal) onFinal();
        }
    };

    const refreshPetHealth = async (petId: string) => {
        const petIndex = pets.value.findIndex(p => p.id === petId);
        if (petIndex === -1) return;
        loading.value = true;
        const [vaccines, vetVisits, treatments, lumps, logs] = await Promise.all([
            fetchPetVaccines(user.value!.uid, petId),
            fetchPetVisits(user.value!.uid, petId),
            fetchPetTreatments(user.value!.uid, petId),
            fetchPetLumps(user.value!.uid, petId),
            fetchPetLogs(user.value!.uid, petId),
        ]);

        pets.value[petIndex] = {
            ...pets.value[petIndex],
            vaccines,
            vetVisits,
            treatments,
            lumps,
            logs,
            nextVaccine: getNextVaccine(vaccines),
            nextVetVisit: getNextVisit(vetVisits),
            nextAntiparasitic: getNextAntiparasitic(logs),
            weight: getCurrentWeight(logs)
        };
        loading.value = false;
    };

    const addNewVaccine = async (newVaccine: VaccineRecord, petId: string) => {
        await handleHealthAction(async () => {
            await addVaccine(newVaccine, petId, user.value!.uid);
            await refreshPetHealth(petId);
            isAddingCare.vaccine = false;
        });
    };

    const updateSelectedVaccine = async (vaccine: VaccineExtended, data: VaccineRecord) => {
        await handleHealthAction(async () => {
            loading.value = true;
            savingCareIds.add(vaccine.id);
            await updateVaccine(vaccine, user.value!.uid, data);
            await refreshPetHealth(vaccine.petId);
            selectVaccine(null);
        }, () => {
            loading.value = false;
            savingCareIds.delete(vaccine.id);
        });
    };

    const deleteSelectedVaccine = async (vaccine: VaccineExtended) => {
        await handleHealthAction(async () => {
            loading.value = true;
            savingCareIds.add(vaccine.id);
            await deleteVaccine(vaccine, user.value!.uid);
            await refreshPetHealth(vaccine.petId);
            selectVaccine(null);
        }, () => {
            loading.value = false;
            savingCareIds.delete(vaccine.id);
        });
    };

    const addNewVetVisit = async (newVisit: VisitRecord, petId: string) => {
        await handleHealthAction(async () => {
            await addVetVisit(newVisit, petId, user.value!.uid);
            await refreshPetHealth(petId);
            isAddingCare.visit = false;
        });
    };

    const updateSelectedVisit = async (visit: VisitExtended, data: VisitRecord) => {
        await handleHealthAction(async () => {
            loading.value = true;
            savingCareIds.add(visit.id);
            await updateVetVisit(visit, user.value!.uid, data);
            await refreshPetHealth(visit.petId);
            selectVisit(null);
        }, () => {
            loading.value = false;
            savingCareIds.delete(visit.id);
        });
    };

    const deleteSelectedVisit = async (visit: VisitExtended) => {
        await handleHealthAction(async () => {
            loading.value = true;
            savingCareIds.add(visit.id);
            selectVisit(null);
            await deleteVisit(visit, user.value!.uid);
            await refreshPetHealth(visit.petId);
        }, () => {
            loading.value = false;
            savingCareIds.delete(visit.id);
        });
    };

    const fetchUserVets = async () => {
        await handleHealthAction(async () => {
            vetLoading.value = true;
            vets.value = await fetchVets(user.value!.uid);
        },
            () => vetLoading.value = false
        );
    };

    const addNewVet = async (newVet: Vet) => {
        await handleHealthAction(async () => {
            vetLoading.value = true;
            const firstOrder = Math.min(0, ...vets.value.map(v => v.order ?? 0)) - 1;
            await addVet({ ...newVet, order: firstOrder }, user.value!.uid);
            await fetchUserVets();
            isAddingCare.vet = false;
        }, () => {
            vetLoading.value = false;
        });
    };

    const moveVet = async (fromId: string, toId: string) => {
        if (fromId === toId) return;
        const previous = vets.value;
        const list = [...vets.value];
        const from = list.findIndex(v => v.id === fromId);
        const to = list.findIndex(v => v.id === toId);
        if (from === -1 || to === -1) return;

        const [moved] = list.splice(from, 1);
        list.splice(to, 0, moved);
        vets.value = list.map((v, i) => ({ ...v, order: i }));

        try {
            await saveVetOrder(user.value!.uid, vets.value);
        } catch (error) {
            console.error("Save vet order error:", error);
            vets.value = previous;
        }
    };

    const updateSelectedVet = async (vet: VetExtended, data: Partial<Vet>) => {
        await handleHealthAction(async () => {
            vetLoading.value = true;
            await updateVet(vet.id, user.value!.uid, data);
            const index = vets.value.findIndex(v => v.id === vet.id);
            const updatedVet: VetExtended = {
                ...vets.value[index],
                ...data,
            };
            vets.value.splice(index, 1, updatedVet);
        }, () => vetLoading.value = false
        );
    };

    const deleteSelectedVet = async (vet: VetExtended) => {
        await handleHealthAction(async () => {
            vetLoading.value = true;
            if (selectedVet.value === vet) selectedVet.value = null;
            await deleteVet(vet.id, user.value!.uid);
            await fetchUserVets();
        }, () => vetLoading.value = false
        );
    };

    const addNewLog = async (newLog: Log, petId: string) => {
        return await handleHealthAction(async () => {
            const logId = await addLog(newLog, petId, user.value!.uid);
            await refreshPetHealth(petId);
            return logId;
        });
    };

    const updateSelectedLog = async (log: LogExtended, data: Log) => {
        await handleHealthAction(async () => {
            loading.value = true;
            savingCareIds.add(log.id);
            await updateLog(log, user.value!.uid, data);
            await refreshPetHealth(log.petId);
            const updatedLog = logs.value.find(l => l.id === log.id);
            if (updatedLog) selectedLog.value = updatedLog;
        }, () => {
            loading.value = false;
            savingCareIds.delete(log.id);
        });
    };

    const deleteSelectedLog = async (log: Pick<LogExtended, "id" | "petId">) => {
        await handleHealthAction(async () => {
            savingCareIds.add(log.id);
            await deleteLog(log, user.value!.uid);
            await refreshPetHealth(log.petId);
            selectLog(null);
        }, () => savingCareIds.delete(log.id)
        );
    };

    const addNewTreatment = async (newTreatment: TreatmentRecord, petId: string) => {
        await handleHealthAction(async () => {
            await addTreatment(newTreatment, petId, user.value!.uid);
            await refreshPetHealth(petId);
            isAddingCare.treatment = false;
        });
    };

    const updateSelectedTreatment = async (treatment: TreatmentExtended, data: TreatmentRecord) => {
        await handleHealthAction(async () => {
            savingCareIds.add(treatment.id);
            await updateTreatment(treatment, user.value!.uid, data);
            await refreshPetHealth(treatment.petId);
            selectTreatment(null);
        }, () => {
            savingCareIds.delete(treatment.id);
        });
    };

    const deleteSelectedTreatment = async (treatment: TreatmentExtended) => {
        await handleHealthAction(async () => {
            savingCareIds.add(treatment.id);
            await deleteTreatment(treatment, user.value!.uid);
            await refreshPetHealth(treatment.petId);
            selectTreatment(null);
        }, () => {
            savingCareIds.delete(treatment.id);
        });
    };

    const addNewLump = async (
        newLump: LumpRecord,
        logFirstCheck: (lumpId: string) => Log,
        petId: string
    ) => {
        return await handleHealthAction(async () => {
            const lumpId = await addLump(newLump, logFirstCheck, petId, user.value!.uid);
            await refreshPetHealth(petId);
            return lumpId;
        });
    };

    const deleteSelectedLump = async (lump: LumpExtended) => {
        await handleHealthAction(async () => {
            await deleteLump(lump, user.value!.uid);
            await refreshPetHealth(lump.petId);
            selectLump(null);
        });
    };

    const updateSelectedLump = async (lump: Pick<LumpExtended, "id" | "petId">, data: Pick<LumpRecord, "title" | "location" | "state">) => {
        await handleHealthAction(async () => {
            await updateLump(lump, user.value!.uid, data);
            await refreshPetHealth(lump.petId);
            selectLump(null);
        });
    };

    return {
        error,
        loading,
        vetLoading,
        resetCareState,
        vaccines,
        vetVisits,
        selectedVaccine,
        selectedVisit,
        selectVaccine,
        selectVisit,
        selectLog,
        selectedAntiparasiticLog,
        selectedMedicationLog,
        selectedOtherLog,
        isAddingCare,
        addNewVaccine,
        updateSelectedVaccine,
        deleteSelectedVaccine,
        addNewVetVisit,
        updateSelectedVisit,
        deleteSelectedVisit,
        fetchUserVets,
        addNewVet,
        moveVet,
        vets,
        isUpdatingVet,
        selectedVet,
        updateSelectedVet,
        deleteSelectedVet,
        selectedLog,
        logs,
        addNewLog,
        updateSelectedLog,
        deleteSelectedLog,
        savingCareIds,
        savingNewLog,
        treatments,
        selectedTreatment,
        addNewTreatment,
        updateSelectedTreatment,
        deleteSelectedTreatment,
        selectTreatment,
        selectLump,
        selectedLump,
        lumps,
        addNewLump,
        updateSelectedLump,
        deleteSelectedLump
    };
};