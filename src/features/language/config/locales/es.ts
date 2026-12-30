
export default {
    common: {
        button: {
            cancel: "Cancelar",
            close: "Cerrar",
            hide: "Occultar",
            confirm: "Confirmar",
            save: "Guardar",
            edit: "Editar",
            clear: "Borrar",
            delete: "Eliminar",
            share: "Compartir",
            back: "Atrás",
            next: "Siguiente",
            add: "Añadir",
            all: "Todos",
        },
        text: {
            genericError: "Se produjo un error inesperado",
            noHistoryText: "No se encontraron registros para la categoría seleccionada",
            noPastTreatments: "No hay tratamientos médicos pasados registrados.",
            noActiveTreatment: "No hay tratamientos médicos activos.",
            noWeightLog: "No hay registros de peso.",
            lastLogged: "Último registro",
            done: "¡Hecho!",
            addPicture: "Añadir una foto de perfil",
            copied: "¡Copiado!",
            errorCopy: "Error al copiar",
            lastChecked: "última actualización: {date}",
            timeline: "Cronología",
            about: "Sobre Pixash"
        },
        header: {
            vetH2: "Cuidado veterinario",
            vetSpan: "Clínicas y tratamientos",
            historyH2: "Historial",
            historySpan: "Registros por mascota",
            login: "Iniciar sesión"
        },
        navbar: {
            home: "Inicio",
            calendar: "Calendario",
            vet: "Veterinario",
            history: "Historial",
        },
        fileInputLabel: "Subir desde tu dispositivo.",
        a11y: {
            petSelector: "selecciona otra mascota",
            petSelected: "Mascota seleccionada: {name}",
            allPetsSelected: "Todas las mascotas seleccionadas",
            goToItem: "Ir al elemento: {item}",
        }
    },
    landing: {
        hero: {
            h1: "Todo el cuidado de tus mascotas en un solo lugar",
            h2: "Salud, actividad e historial",
            p: "Registra vacunas, visitas al veterinario, tratamientos, peso y rutinas diarias.",
            cta: {
                openApp: "Abrir App",
                learnMore: "Saber más",
            },
            alt: {
                sasha: "Imagen de un perro",
                pixie: "Imagen de un gato",
                dashboard: "Imagen de la pantalla del panel de control de Pixash",
            },
            bubbles: {
                pixie: "Mi próximo antiparasitario es en 16 días.",
                sasha: "¿Cuándo es mi próxima vacuna?"
            }
        },
        calendar: {
            h2: "El calendario de Pixie",
            h1: "Sabe qué viene después",
            p: "Consulta las próximas vacunas, visitas al veterinario y antiparasitarios en un mismo calendario y revisa todo lo que has registrado.",
            li1: "Vista mensual, filtrada por mascota",
            li2: "Consulta los próximos cuidados y los eventos pasados juntos",
            li3: "Registra actividad, higiene, comportamiento y más"
        },
        treatments: {
            h2: "El tratamiento post-operatorio de Sasha",
            h1: "Nunca dudes si se lo has dado",
            p: "Lleva un registro de tratamientos y medicación en un solo lugar. Registra cada dosis, consulta lo que viene después y detecta de un vistazo las dosis pendientes.",
            li1: "Tratamientos activos y programados de un vistazo",
            li2: "Registra una dosis con un toque",
            li3: "Las dosis pendientes son fáciles de identificar"
        },
        features: {
            h1: "Todo lo que tu mascota necesita, en un solo lugar",
            lump: {
                title: "Seguimiento de bultos",
                description: "Haz una foto de un bulto y vuelve a revisarlo con el tiempo. Observa cómo cambia y comparte un registro claro con tu veterinario."
            },
            weight: {
                title: "Control de peso",
                description: "Registra el peso y sigue su evolución en una gráfica sencilla.",
                caption: "* Pixie tiene opiniones."
            },
            insuranceChip: {
                title: "Seguro y microchip",
                description: "Ten a mano el número de microchip y la información de contacto del seguro de tus mascotas."
            },
            vets: {
                title: "Tus veterinarios, siempre a mano",
                description: "Guarda clínicas con teléfono, correo electrónico, horarios... vinculadas a la mascota adecuada."
            },
            history: {
                title: "Un historial completo, por mascota",
                description: "Filtra por vacunas, visitas al veterinario, peso, antiparasitarios y otros eventos. Encuentra cada registro fácilmente."
            },
            multiPet: {
                title: "Pensado para todas tus mascotas",
                description: "Crea un perfil para cada mascota y mantén su cuidado, historial y registros separados."
            },
        },
        footer: "Hecho con cariño para Sasha y Pixie"
    },
    auth: {
        password: {
            show: "Mostrar contraseña",
            hide: "Ocultar contraseña",
        },
        login: "Iniciar sesión",
        loginWithGoogle: "Iniciar sesión con Google",
        register: "Registrarse",
        switchToLogin: "Ya tengo una cuenta",
        logOut: "Cerrar sesión",
        nameLabel: "¿Cómo debemos llamarte?",
        namePlaceholder: "El dueño de Sasha",
        emailLabel: "Correo electrónico",
        passwordLabel: "Contraseña",
        deleteAccount: {
            title: "Eliminar cuenta",
            warning: "Esto eliminará permanentemente tu cuenta, incluyendo todas tus mascotas, veterinarios e historial médico. Esta acción no se puede deshacer.",
            passwordLabel: "Confirma tu contraseña",
            cta: "Sí, eliminar mi cuenta",
            deleting: "Eliminando...",
            wrongPassword: "Contraseña incorrecta. Inténtalo de nuevo.",
            popupClosed: "Se cerró el inicio de sesión con Google antes de completarse. Inténtalo de nuevo."
        }
    },
    addMenu: {
        pet: "Añadir mascota",
        vetVisit: "Registrar visita veterinaria",
        vaccine: "Registrar vacuna",
        vet: "Añadir veterinario",
        log: "Nuevo registro",
        antiparasitic: "Añadir antiparasitario",
        treatment: "Añadir tratamiento",
        lump: "Registrar un bulto"
    },
    userMenu: {
        logout: "Cerrar sesión",
        updatePicture: "Actualizar foto de perfil",
        updateName: "Editar nombre",
        deleteAccount: "Delete account"
    },
    dashboard: {
        title: {
            petProfile: "Perfil de {name}",
            upcoming: "Próximos 3 meses",
            nextVaccine: "Próxima vacuna",
            nextVetVisit: "Próxima visita veterinaria",
            nextAntiparasitic: "Próximo antiparasitario",
            weightTracking: "Seguimiento de peso",
            activeTreatments: "Tratamientos activos",
            lumpMonitoring: "Bultos y protuberancias"
        }
    },
    vet: {
        label: {
            phone: "Teléfono",
            hours: "Horario",
            email: "Correo electrónico",
        },
        notesPlaceholder: "Añade notas sobre este veterinario aquí…",
        addProfileLabel: {
            phone: "Añadir número de teléfono",
            hours: "Añadir horario de atención",
            email: "Añadir correo electrónico",
        },
        cta: {
            delete: "Eliminar a {name}",
            call: "📞 Llamar",
            maps: "🗺️  Mapa",
            visit: "Registrar visita",
            email: "Enviar correo a {name}",
            edit: "Editar {name}",
            notes: "Editar notas",
            saveNotes: "Dejar de editar notas",
            moveEarlier: "Mover a {name} antes",
            moveLater: "Mover a {name} después"
        },
    },
    pet: {
        title: {
            addFirstPet: "El cuidado de tu mascota empieza aquí",
            addPet: "Añadir una mascota",
            editPet: "Editar {name}",
            log: "Registrar cuidado",
            otherLog: "{subtype}",
        },
        addFirstPet: "Aún no has añadido ninguna mascota.",
        cta: {
            save: "Guardar {name}",
            delete: "Eliminar {name}",
            updatePic: "Actualizar la foto de {name}",
            saveLog: "Guardar registro de {subtype}",
        },
        profile: {
            labels: {
                sex: {
                    male: "macho",
                    female: "hembra",
                },
                sterilized: {
                    male: "Castrado",
                    female: "Esterilizada"
                },
                age: {
                    oneYearOld: "1 año",
                    yearsOld: "{years} años",
                    oneMonthOld: "1 mes",
                    monthsOld: "{months} meses",
                    lessThanMonth: "Menos de un mes"
                },
                weight: "Peso",
                microchipped: "Con microchip",
                microchip: "Microchip",
                generalInformation: "Información general",
                nextVaccine: "Próxima vacuna",
                insurance: "Seguro",
                insured: "Tiene seguro",
            },
            edit: {
                weight: "Registrar el peso de {name}",
                microchip: "Editar el microchip de {name}",
                generalInformation: "Editar {name}",
                nextVaccine: "Editar próxima vacuna",
            },
            addChip: "Añadir el microchip de {name}",
            deleteChip: "Eliminar el microchip de {name}"
        },
        form: {
            name: "Nombre",
            species: "Especie",
            breed: "Raza",
            birthDate: "Fecha de nacimiento",
            sex: "Sexo",
            sterilized: "Esterilizado/a",
            microchipped: "Con microchip",
            placeholderBreed: "Selecciona una raza...",
            logType: "¿Qué...",
            date: "Fecha",
            notes: "Notas",
            notesPlaceholder: "Información adicional (opcional)",
        },
        species: {
            dog: "Perro",
            cat: "Gato",
            smallMammal: "Pequeño mamífero",
            bird: "Ave",
            fish: "Pez",
            reptile: "Reptil",
            amphibian: "Anfibio"
        },
        breeds: {
            dog: {
                akita: "Akita",
                amstaff: "Staffordshire Americano",
                australianShepherd: "Pastor Australiano",
                basset: "Basset Hound",
                beagle: "Beagle",
                bernese: "Boyero de Berna",
                bichon: "Bichón Frisé",
                borderCollie: "Border Collie",
                bostonTerrier: "Boston Terrier",
                boxer: "Bóxer",
                brittany: "Braco de Bretaña",
                bulldog: "Bulldog",
                canaryMastiff: "Presa Canario",
                caneCorso: "Cane Corso",
                kingCharles: "Cavalier King Charles Spaniel",
                chihuahua: "Chihuahua",
                cocker: "Cocker Spaniel",
                collie: "Collie",
                dachshund: "Teckel",
                doberman: "Dóberman",
                englishSetter: "Setter Inglés",
                englishSpringer: "Springer Spaniel Inglés",
                frenchBulldog: "Bulldog Francés",
                germanShepherd: "Pastor Alemán",
                germanShorthaired: "Braco Alemán de Pelo Corto",
                goldenRetriever: "Golden Retriever",
                greatDane: "Gran Danés",
                havanese: "Habanero",
                irishSetter: "Setter Irlandés",
                jackRussell: "Jack Russell Terrier",
                labrador: "Labrador Retriever",
                maltese: "Bichón Maltés",
                mastiff: "Mastín",
                schnauzer: "Schnauzer Miniatura",
                newfoundland: "Terranova",
                corgi: "Corgi Galés de Pembroke",
                pitbull: "Pit Bull Terrier",
                pomeranian: "Pomerania",
                poodle: "Caniche",
                pug: "Carlino",
                rottweiler: "Rottweiler",
                samoyed: "Samoyedo",
                shetland: "Pastor de Shetland",
                shibaInu: "Shiba Inu",
                shihTzu: "Shih Tzu",
                husky: "Husky Siberiano",
                staffie: "Staffordshire Bull Terrier",
                vizsla: "Vizsla",
                weimaraner: "Braco de Weimar",
                yorkshire: "Yorkshire Terrier",
            },
            cat: {
                abyssinian: "Abisinio",
                bengal: "Bengalí",
                birman: "Birmano",
                britishShorthair: "Británico de Pelo Corto",
                devonRex: "Devon Rex",
                domesticLonghair: "Doméstico de Pelo Largo",
                domesticShorthair: "Doméstico de Pelo Corto",
                maineCoon: "Maine Coon",
                norwegianForestCat: "Bosque de Noruega",
                orientalShorthair: "Oriental de Pelo Corto",
                persian: "Persa",
                ragdoll: "Ragdoll",
                russianBlue: "Azul Ruso",
                scottishFold: "Scottish Fold",
                siamese: "Siamés",
                sphynx: "Sphynx",
            },
            unknown: "Raza desconocida",
            mixed: "Raza mixta",
        },
        insurance: {
            company: "Compañía de seguros",
            policy: "N° de póliza",
            contact: "Teléfono",
            web: "Sitio web",
            update: "Datos del seguro",
        },
        logs: {
            feeding: "Alimentación",
            water: "Hidratación",
            cleaning: "Limpieza",
            behavior: "Comportamiento",
            activity: "Actividad",
            grooming: "Aseo",
            reproduction: "Reproducción",
            other: "Otro",
        },
    },
    health: {
        title: {
            addVaccine: "Añadir vacuna",
            addVetVisit: "Añadir cita veterinaria",
            editVaccine: "Editar vacuna",
            editVetVisit: "Editar la cita veterinaria de {name}",
            addVet: "Añadir veterinario",
            editVet: "Editar {name}",
            myVets: "Mis veterinarios",
            logAntiparasitic: "Registrar antiparasitario",
            addTreatment: "Añadir tratamiento",
            editTreatment: "Editar tratamiento"
        },
        cta: {
            saveVaccine: "Guardar vacuna",
            saveVisit: "Guardar visita veterinaria",
            saveVet: "Guardar {name}",
            saveLump: "Registrar bulto",
            saveNextDose: "Guardar próxima dosis",
            deleteVaccine: "Eliminar vacuna",
            deleteVisit: "Eliminar visita veterinaria",
            deleteVet: "Eliminar veterinario",
            deleteAntiparasitic: "Eliminar registro de antiparasitario",
            logWeight: "Registrar peso",
            logTreatment: "Registrar tratamiento",
            startTreatment: "Iniciar tratamiento",
            saveTreatment: "Guardar tratamiento",
            viewTreatment: "Ver detalles del tratamiento",
            deleteTreatment: "Eliminar tratamiento",
            logDose: "Registrar dosis",
            editMedTime: "Actualizar hora de administración",
            backDash: "Volver al panel",
            backCal: "Volver al calendario",
            markDone: "Marcar como hecho"
        },
        sharedFields: {
            givenDate: "Fecha de administración",
            nextDose: "¿Próxima dosis programada?",
            dueDate: "Próxima fecha",
            notes: "Notas",
            notesPlaceholder: "Comentarios (opcional)",
            photos: "Fotos",
        },
        vaccines: {
            form: {
                types: "Vacuna",
                stage: "Etapa",
                given: "{name} ya ha recibido esta vacuna",
                vet: "Veterinario",
                validationTypes: "Debes seleccionar un tipo de vacuna",
            },
            stage: {
                adult: "Adulto",
                young: "Joven",
            },
            types: {
                rabies: "Rabia",
                other: "Otras vacunas",
                dog: {
                    combo: "Combo básico (DAPP)",
                    leish: "Leishmaniosis"
                },
                cat: {
                    combo: "Combo básico (FVRCP)",
                    felv: "Leucemia felina (FeLV)",
                    fiv: "Inmunodeficiencia felina (FIV)",
                },
                smallMammal: {
                    myxo: "Mixomatosis + RHD",
                    distemper: "Moquillo",
                }
            }
        },
        antiparasitics: {
            form: {
                treated: "¿Qué trataste?",
                notes: "Otra información",
                validationTypes: "Debes seleccionar qué se trató",
                viewTitle: "Antiparasitario",
                notGiven: "{name} aún no ha recibido este antiparasitario",
            },
            logged: "Antiparasitario contra {parasites} registrado para {name}.",
            types: {
                worms: "Gusanos intestinales",
                fleas: "Pulgas",
                ticks: "Garrapatas",
                heartworms: "Gusano del corazón",
                mites: "Ácaros",
                lice: "Piojos",
                protozoa: "Protozoos",
                other: "Otro tratamiento"
            },
        },
        vet: {
            vetForm: {
                name: "Nombre",
                address1: "Dirección línea 1",
                address2: "Dirección línea 2",
                city: "Localidad/Ciudad",
                postCode: "Código postal",
                types: "Rol(es) del veterinario",
                assignedPets: "Mascota(s) asignada(s)",
                phone: "Número de teléfono",
                email: "Correo electrónico",
                hours: "Horario de atención"
            },
            visitForm: {
                title: "Motivo de la visita",
                date: "Fecha",
                vet: "Veterinario",
                other: "Otro",
                placeholderVet: "Escribe el nombre de tu veterinario...",
                chooseExisting: "Elegir de mis veterinarios"
            },
            types: {
                primary: "Principal",
                secondary: "Secundario",
                emergency: "Emergencia"
            }
        },
        treatment: {
            ongoing: "Tratamiento en curso",
            until: "hasta ",
            ended: "finalizado: ",
            summaryLabel: "ver acciones del registro",
            modalTitle: "¿Cuándo le diste {medication} a {name}?",
            missedDoses: "Omitidas",
            missedDoseToday: "Has olvidado una dosis hoy",
            treatments: "Tratamientos",
            pastTreatments: "Tratamientos anteriores",
            scheduledTreatments: "Tratamientos programados",
            viewMedLog: "Ver registros",
            historyModal: {
                logged: "Registradas",
                missed: "Omitidas *",
                window: "Periodo actual",
                beforeStart: "Antes de la fecha de inicio",
                afterEnd: "Después de la fecha de fin",
                bottomText: "Los registros fuera de las fechas actuales del tratamiento se conservan, pero quedan marcados. Edítalos o elimínalos aquí si ya no corresponden.",
                bottomText2: "* No incluye las dosis de hoy."
            },
            form: {
                name: "Nombre del tratamiento",
                startDate: "Fecha de inicio",
                vet: "Prescrito por",
                medicine: {
                    title: "Medicamento {index}",
                    name: "Nombre del medicamento",
                    instructions: "Instrucciones de la medicación",
                    frequency: {
                        label: "Frecuencia de la medicación",
                        daily: "Diaria",
                        twiceDaily: "Dos veces al día",
                        threeDaily: "Tres veces al día",
                        every48: "Cada 48h",
                        custom: "Personalizada"
                    },
                    noEnd: "Sin fecha de fin",
                    endDate: "Fecha de fin",
                    validationFrequency: "Debes seleccionar una frecuencia",
                    cta: "Añadir medicamento",
                    delete: "Eliminar medicamento"
                }
            }
        },
        lumps: {
            form: {
                heading: "Registrar un bulto",
                title: "Título",
                location: {
                    label: "Ubicación",
                    left: "Lado izquierdo",
                    right: "Lado derecho"
                },
                size: "Tamaño",
                status: {
                    label: "Estado",
                    monitoring: "En observación",
                    checked: "Revisado",
                    pending: "En análisis",
                    removed: "Extirpada",
                },
                state: {
                    label: "Naturaleza",
                    malignant: "Maligna",
                    benign: "Benigna",
                    unknown: "Sin determinar",
                },
                bodyMapControls: {
                    zoomLabel: "Controles de zoom",
                    zoomIn: "Acercar",
                    zoomOut: "Alejar",
                    panLabel: "Controles de desplazamiento",
                    panLeft: "Desplazar a la izquierda",
                    panUp: "Desplazar hacia arriba",
                    panDown: "Desplazar hacia abajo",
                    panRight: "Desplazar a la derecha"
                },
                bodyRegions: {
                    instructions: {
                        action: "Toca el {species}",
                        detail: "para colocar el marcador en el lugar exacto"
                    },
                    instructions2: "O elige directamente una parte del cuerpo",
                    snout: "Hocico {side}",
                    head: "Cabeza {sideF}",
                    ear: "Oreja {sideF}",
                    neckCollar: "Cuello {side}",
                    shoulder: "Hombro {side}",
                    back: "Lomo {side}",
                    belly: "Vientre {side}",
                    flank: "Flanco {side}",
                    hip: "Cadera {sideF}",
                    frontLeg: "Pata delantera {sideF}",
                    hindLeg: "Pata trasera {sideF}",
                    tail: "Cola {sideF}",
                },
                sides: { left: "izquierdo", right: "derecho" },
                sidesFeminine: { left: "izquierda", right: "derecha" },
            },
            trend: {
                up: "creciendo",
                down: "reduciéndose",
                stable: "estable",
            },
            currentSize: "tamaño actual",
            sinceFirstMeasured: "desde la primera medición",
            checksLogged: "seguimientos registrados",
            addCheck: "Nuevo seguimiento"
        },
        nextDueModal: {
            title: "¿Cuándo es la próxima dosis?",
            text: "Añade una fecha para mantener al día el calendario de tu mascota.",
            skip: "Omitir por ahora",
            dateOptions: {
                legend: "Elige una opción para establecer la fecha automáticamente.",
                week: "1 semana",
                month: "1 mes",
                month2: "2 meses",
                month3: "3 meses",
                month6: "6 meses",
                year: "1 año"
            }
        }
    },
    events: {
        thisMonth: "Este mes",
        nextAntiparasitic: "Próximo antiparasitario",
        legend: "Leyenda",
        visits: "Visitas veterinarias",
        vaccines: "Vacunas",
        antiparasitics: "Antiparasitarios",
        other: "Otros eventos",
        weightLog: "Registro de peso",
        eventTag: {
            vaccine: "Vacuna",
            visit: "Visita veterinaria",
            antiparasite: "Antiparasitario",
            other: "Otro",
            weight: "Peso"
        },
        noUpcomingVisit: "No hay ninguna visita al veterinario programada.",
        noEventText: "No hay citas ni cuidados programados.",
        ics: {
            title: "Añadir a calendario externo",
            download: "Descargar archivo .ics"
        }
    },
    toast: {
        dismiss: "Descartar notificación",
        success: {
            title: {
                generic: "Éxito",
                newUser: "¡Hola {name}!",
                loggedUser: "¡Hola de nuevo!"
            },
            message: {
                userAuthenticated: "Has iniciado sesión correctamente.",
                usernameUpdated: "Tu nombre se ha cambiado correctamente a {name}",
                userPictureUpdated: "Tu foto de perfil se ha actualizado correctamente",
                petPictureUpdated: "La foto de {name} se ha actualizado correctamente",
                nameAdded: "{name} se ha añadido correctamente",
                nameUpdated: "{name} se ha actualizado correctamente",
                nameDeleted: "{name} se ha eliminado correctamente",
                vaccineAdded: "{type} de {name} añadida correctamente",
                vaccineUpdated: "{type} de {name} actualizada correctamente",
                visitAdded: "{title} de {name} añadida correctamente",
                visitUpdated: "{title} de {name} actualizada correctamente",
                treatmentAdded: "{title} de {name} añadido correctamente",
                treatmentUpdated: "{title} de {name} actualizado correctamente",
                logAdded: "Registro de {subtype} de {name} añadido correctamente",
                eventDeleted: "{title} de {name} se ha eliminado correctamente",
                logDeleted: "Registro eliminado",
                insuranceDeleted: "Información del seguro eliminada",
                markedDone: "Listo, esta tarea de cuidado se ha completado.",
                insuranceUpdated: "La información del seguro de {name} se ha actualizado correctamente",
                lumpAdded: "Nuevo bulto de {name} registrado correctamente",
                lumpUpdated: "{title} se ha actualizado correctamente",
                lumpDeleted: "El bulto siguiente: {title} se ha eliminado correctamente",
            },
        },
        error: {
            genericTitle: "Error",
            errorPicture: "No se pudo subir tu foto. Por favor, inténtalo de nuevo",
            errorFile: "No se pudo subir tu documento. Por favor, inténtalo de nuevo",
            errorDeletionPicture: "No se pudo eliminar tu foto. Por favor, inténtalo de nuevo"
        }
    },
    dialog: {
        deleteGenericMsg: "Esta acción no se puede deshacer. ¿Seguro que deseas continuar?",
        deletePet: {
            title: "¿Eliminar a {name}?",
            message: "Esto eliminará el perfil de {name} y la información registrada. Esta acción no se puede deshacer. ¿Seguro que deseas continuar?",
        },
        deleteRecord: {
            title: "¿Eliminar el registro de {title} de {name}?",
        },
        deleteWeight: {
            title: "¿Eliminar el registro de peso de {name}?",
        },
        deleteVisit: {
            title: "¿Eliminar visita veterinaria?"
        },
        deleteVet: {
            title: "¿Eliminar a {name}?",
            message: "Esto eliminará la información de contacto de {name}. Esta acción no se puede deshacer. ¿Seguro que deseas continuar?",
        },
        deleteTreatment: {
            title: "¿Eliminar {title}?",
            message: "Esto eliminará permanentemente el tratamento {title} de {name}. Esta acción no se puede deshacer. ¿Seguro que deseas continuar?",
        },
        deleteLump: {
            title: "¿Eliminar {title}?",
        },
        deletePicture: {
            title: "¿Eliminar foto?",
        },
        deleteInsurance: {
            title: "¿Eliminar información del seguro?"
        }
    },
    tsToDate: {
        today: "Hoy",
        tomorrow: "Mañana",
        yesterday: "Ayer",
        daysAgo: "hace {number} días",
        daysUntil: "en {number} días",
        monthsUntil: "en {number} mes",
        monthsAgo: "hace {number} mes",
    }
};