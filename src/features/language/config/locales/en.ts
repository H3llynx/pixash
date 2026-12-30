
export default {
    common: {
        button: {
            cancel: "Cancel",
            close: "Close",
            hide: "Hide",
            confirm: "Confirm",
            save: "Save",
            edit: "Edit",
            clear: "Clear",
            delete: "Delete",
            share: "Share",
            back: "Back",
            next: "Next",
            add: "Add",
            all: "All"
        },
        text: {
            genericError: "Something went wrong. Please try again.",
            noHistoryText: "No records found for the selected category",
            noPastTreatments: "There is no past medical treatment recorded.",
            noActiveTreatment: "No active medical treatments.",
            noWeightLog: "No weight log registered.",
            lastLogged: "Last logged",
            done: "Done!",
            addPicture: "Add a profile picture",
            copied: "Copied!",
            errorCopy: "Failed to copy",
            lastChecked: "last checked {date}",
            timeline: "Timeline",
            about: "About Pixash"
        },
        header: {
            vetH2: "Vet care",
            vetSpan: "Clinics & treatments",
            historyH2: "History",
            historySpan: "Health records & stats per pet",
            login: "Sign in"
        },
        navbar: {
            home: "Home",
            calendar: "Calendar",
            vet: "Vet",
            history: "History",
        },
        fileInputLabel: "Upload from your device.",
        a11y: {
            petSelector: "select another pet",
            petSelected: "{name} selected",
            allPetsSelected: "All pets selected",
            goToItem: "Go to item {item}",
        }
    },
    landing: {
        hero: {
            h1: "All your pet’s care in one place",
            h2: "Pet care, organized",
            p: "Track vaccines, vet visits, treatments, weight, and daily activity.",
            cta: {
                openApp: "Open App",
                learnMore: "Learn More",
            },
            alt: {
                sasha: "Dog image",
                pixie: "Cat image",
                dashboard: "Dashboard image"
            },
            bubbles: {
                pixie: "My next antiparasitic is in 16 days.",
                sasha: "When is my next vaccine?"
            }
        },
        calendar: {
            h2: "Pixie's calendar",
            h1: "Know what's next",
            p: "See upcoming vaccines, vet visits, and antiparasitics in one calendar, then check back on everything you’ve logged.",
            li1: "Month view, filtered by pet",
            li2: "See upcoming care and past events side by side",
            li3: "Log activity, grooming, behavior, and more"
        },
        treatments: {
            h2: "Sasha's post-op treatment",
            h1: "See exactly where treatment stands",
            p: "Track treatments and medication in one place. Log each dose, see what comes next, and easily spot anything missed.",
            li1: "Active and scheduled treatments at a glance",
            li2: "Log a dose in one tap",
            li3: "Missed doses are easy to spot"
        },
        features: {
            h1: "Everything your pet needs, in one place",
            lump: {
                title: "Lump monitoring",
                description: "Photograph a lump and re-check it over time. See how it changes and share a clear record with your vet."
            },
            weight: {
                title: "Weight tracking",
                description: "Log weight and follow the trend in a simple chart.",
                caption: "* Pixie has notes."
            },
            insuranceChip: {
                title: "Insurance & microchip",
                description: "Keep policy numbers and chip IDs handy, with one-tap copying."
            },
            vets: {
                title: "Your vets, always at hand",
                description: "Save clinics with phone, email, opening hours, and an emergency note — linked to the right pet."
            },
            history: {
                title: "A full history, per pet",
                description: "Filter by vaccines, vet visits, weight, antiparasitics, and other events. Every record is easy to find."
            },
            multiPet: {
                title: "Made for every pet",
                description: "Create a profile for each pet and keep their care, history, and records separate."
            }
        },
        footer: "Made with care for Sasha and Pixie"
    },
    auth: {
        password: {
            show: "Show password",
            hide: "Hide password",
        },
        login: "Sign in",
        loginWithGoogle: "Login with Google",
        register: "Register",
        switchToLogin: "I already have an account",
        logOut: "Sign out",
        nameLabel: "How should we call you?",
        namePlaceholder: "Sasha's owner",
        emailLabel: "Email address",
        passwordLabel: "Password",
        deleteAccount: {
            title: "Delete account",
            warning: "This will permanently delete your account, including all your pets, vets, and health records. This action cannot be undone.",
            passwordLabel: "Confirm your password",
            cta: "Yes, delete my account",
            deleting: "Deleting...",
            wrongPassword: "Incorrect password. Please try again.",
            popupClosed: "Google sign-in was closed before completing. Please try again.",
        }
    },
    addMenu: {
        pet: "Add pet",
        vetVisit: "Log vet visit",
        vaccine: "Log vaccine",
        vet: "Add vet",
        log: "New log",
        antiparasitic: "Add antiparasitic",
        treatment: "Add treatment",
        lump: "Add a lump"
    },
    userMenu: {
        logout: "Log out",
        updatePicture: "Update profile picture",
        updateName: "Edit name",
        deleteAccount: "Delete account"
    },
    dashboard: {
        title: {
            petProfile: "{name}'s profile",
            upcoming: "Next 3 months",
            nextVaccine: "Next Vaccine",
            nextVetVisit: "Next vet visit",
            nextAntiparasitic: "Next antiparasitic",
            weightTracking: "Weight tracking",
            activeTreatments: "Active treatments",
            lumpMonitoring: "Lumps & growths"
        }
    },
    vet: {
        label: {
            phone: "Phone",
            hours: "Hours",
            email: "Email",
        },
        notesPlaceholder: "Add notes about this vet here…",
        addProfileLabel: {
            phone: "Add phone number",
            hours: "Add working hours",
            email: "Add email",
        },
        cta: {
            delete: "Delete {name}",
            call: "📞 Call",
            maps: "🗺️  Maps",
            visit: "Log visit",
            email: "Email {name}",
            edit: "Edit {name}",
            notes: "Edit notes",
            saveNotes: "Stop editing notes",
            moveEarlier: "Move {name} earlier",
            moveLater: "Move {name} later"
        },
    },
    pet: {
        title: {
            addFirstPet: "Your pet care starts here",
            addPet: "Add a pet",
            editPet: "Edit {name}",
            log: "Log care",
            otherLog: "{subtype} record",
        },
        addFirstPet: "You haven't added any pets yet.",
        cta: {
            save: "Save {name}",
            delete: "Delete {name}",
            updatePic: "Update {name}'s picture",
            saveLog: "Save {subtype} record",
        },
        profile: {
            labels: {
                sex: {
                    male: "male",
                    female: "female",
                },
                sterilized: {
                    male: "Neutered",
                    female: "Spayed"
                },
                age: {
                    oneYearOld: "1 year old",
                    yearsOld: "{years} years old",
                    oneMonthOld: "1 month old",
                    monthsOld: "{months} months old",
                    lessThanMonth: "Less than a month old"
                },
                weight: "Weight",
                microchipped: "Microchipped",
                microchip: "Microchip",
                generalInformation: "General information",
                nextVaccine: "Next vaccine",
                insurance: "Insurance",
                insured: "Insured",
            },
            edit: {
                weight: "Log {name}'s weight",
                microchip: "Edit {name}'s microchip",
                generalInformation: "Edit {name}'s general information",
                nextVaccine: "Edit next vaccine",
            },
            addChip: "Add {name}'s microchip",
            deleteChip: "Delete {name}'s microchip"
        },
        form: {
            name: "Name",
            species: "Species",
            breed: "Breed",
            birthDate: "Birth date",
            sex: "Sex",
            sterilized: "Spayed / neutered",
            microchipped: "Microchipped",
            placeholderBreed: "Select breed...",
            logType: "What...",
            date: "Date",
            notes: "Notes",
            notesPlaceholder: "Additional information (optional)",
        },
        species: {
            dog: "Dog",
            cat: "Cat",
            smallMammal: "Small mammal",
            bird: "Bird",
            fish: "Fish",
            reptile: "Reptile",
            amphibian: "Amphibian"
        },
        breeds: {
            dog: {
                akita: "Akita",
                amstaff: "American Staffordshire Terrier",
                australianShepherd: "Australian Shepherd",
                basset: "Basset Hound",
                beagle: "Beagle",
                bernese: "Bernese Mountain Dog",
                bichon: "Bichon Frise",
                borderCollie: "Border Collie",
                bostonTerrier: "Boston Terrier",
                boxer: "Boxer",
                brittany: "Brittany",
                bulldog: "Bulldog",
                canaryMastiff: "Canary Mastiff",
                caneCorso: "Cane Corso",
                kingCharles: "Cavalier King Charles Spaniel",
                chihuahua: "Chihuahua",
                cocker: "Cocker Spaniel",
                collie: "Collie",
                dachshund: "Dachshund",
                doberman: "Doberman Pinscher",
                englishSetter: "English Setter",
                englishSpringer: "English Springer Spaniel",
                frenchBulldog: "French Bulldog",
                germanShepherd: "German Shepherd",
                germanShorthaired: "German Shorthaired Pointer",
                goldenRetriever: "Golden Retriever",
                greatDane: "Great Dane",
                havanese: "Havanese",
                irishSetter: "Irish Setter",
                jackRussell: "Jack Russell Terrier",
                labrador: "Labrador Retriever",
                maltese: "Maltese",
                mastiff: "Mastiff",
                schnauzer: "Miniature Schnauzer",
                newfoundland: "Newfoundland",
                corgi: "Pembroke Welsh Corgi",
                pitbull: "Pit Bull Terrier",
                pomeranian: "Pomeranian",
                poodle: "Poodle",
                pug: "Pug",
                rottweiler: "Rottweiler",
                samoyed: "Samoyed",
                shetland: "Shetland Sheepdog",
                shibaInu: "Shiba Inu",
                shihTzu: "Shih Tzu",
                husky: "Siberian Husky",
                staffie: "Staffordshire Bull Terrier",
                vizsla: "Vizsla",
                weimaraner: "Weimaraner",
                yorkshire: "Yorkshire Terrier",
            },
            cat: {
                abyssinian: "Abyssinian",
                bengal: "Bengal",
                birman: "Birman",
                britishShorthair: "British Shorthair",
                devonRex: "Devon Rex",
                domesticLonghair: "Domestic Longhair",
                domesticShorthair: "Domestic Shorthair",
                maineCoon: "Maine Coon",
                norwegianForestCat: "Norwegian Forest Cat",
                orientalShorthair: "Oriental Shorthair",
                persian: "Persian",
                ragdoll: "Ragdoll",
                russianBlue: "Russian Blue",
                scottishFold: "Scottish Fold",
                siamese: "Siamese",
                sphynx: "Sphynx",
            },
            unknown: "Unknown",
            mixed: "Mixed breed"
        },
        insurance: {
            company: "Insurance company",
            policy: "Policy n°",
            contact: "Claims line",
            web: "Website",
            update: "Insurance details",
        },
        logs: {
            feeding: "Feeding",
            water: "Hydration",
            cleaning: "Cleaning",
            behavior: "Behavior",
            activity: "Activity",
            grooming: "Grooming",
            reproduction: "Reproduction",
            other: "Other",
        },
    },
    health: {
        title: {
            addVaccine: "Add vaccine",
            addVetVisit: "Add vet appointment",
            editVaccine: "Edit vaccine",
            editVetVisit: "Edit {name}'s vet appointment",
            addVet: "Add vet",
            editVet: "Edit {name}",
            myVets: "My vets",
            logAntiparasitic: "Log antiparasitic",
            addTreatment: "Add treatment",
            editTreatment: "Edit treatment"
        },
        cta: {
            saveVaccine: "Save vaccine",
            saveVisit: "Save vet visit",
            saveVet: "Save {name}",
            saveLump: "Save lump",
            saveNextDose: "Save next dose",
            deleteVaccine: "Delete vaccine",
            deleteVisit: "Delete vet visit",
            deleteVet: "Delete vet",
            deleteAntiparasitic: "Delete antiparasitic log",
            logWeight: "Log weight",
            logTreatment: "Log treatment",
            startTreatment: "Start treatment",
            saveTreatment: "Save treatment",
            viewTreatment: "View treatment detail",
            deleteTreatment: "Delete treatment",
            logDose: "Log dose",
            editMedTime: "Update medication given time",
            backDash: "Back to dashboard",
            backCal: "Back to calendar",
            markDone: "Mark as done",
        },
        sharedFields: {
            givenDate: "Date given",
            nextDose: "Next dose scheduled?",
            dueDate: "Next due date",
            notes: "Notes",
            notesPlaceholder: "Comments (optional)",
            photos: "Photos"
        },
        vaccines: {
            form: {
                types: "Vaccine",
                stage: "Stage",
                given: "{name} has already received this vaccine",
                vet: "Vet",
                validationTypes: "You must select a vaccine type",
            },
            stage: {
                adult: "Adult",
                young: "Young",
            },
            types: {
                rabies: "Rabies",
                other: "Other vaccines",
                dog: {
                    combo: "Core combo (DAPP)",
                    leish: "Leishmaniosis"
                },
                cat: {
                    combo: "Core combo (FVRCP)",
                    felv: "Feline leukemia (FeLV)",
                    fiv: "Feline immunodeficiency (FIV)",
                },
                smallMammal: {
                    myxo: "Myxomatosis + RHD",
                    distemper: "Distemper",
                },
            }
        },
        antiparasitics: {
            form: {
                treated: "What did you treat?",
                notes: "Other information",
                validationTypes: "You must select what was treated",
                viewTitle: "Antiparasitic",
                notGiven: "{name} has not yet received this antiparasitic"
            },
            logged: "Antiparasitic against {parasites} logged for {name}.",
            types: {
                worms: "Intestinal worms",
                fleas: "Fleas",
                ticks: "Ticks",
                heartworms: "Heartworms",
                mites: "Mites",
                lice: "Lice",
                protozoa: "Protozoa",
                other: "Other treatment"
            },
        },
        vet: {
            vetForm: {
                name: "Name",
                address1: "Address line 1",
                address2: "Address line 2",
                city: "Town/City",
                postCode: "Postcode",
                types: "Vet role(s)",
                assignedPets: "Assigned pet(s)",
                phone: "Phone number",
                email: "Email",
                hours: "Working hours",
            },
            visitForm: {
                title: "Reason for visit",
                date: "Date",
                vet: "Vet",
                other: "Other",
                placeholderVet: "Type your vet's name...",
                chooseExisting: "Pick from my vets"
            },
            types: {
                primary: "Primary",
                secondary: "Secondary",
                emergency: "Emergency"
            },
        },
        treatment: {
            ongoing: "Ongoing treatment",
            until: "until ",
            ended: "ended: ",
            summaryLabel: "view log actions",
            modalTitle: "When did you give {medication} to {name}?",
            missedDoses: "Missed doses",
            missedDoseToday: "You've missed a dose today",
            treatments: "Treatments",
            pastTreatments: "Past treatments",
            scheduledTreatments: "Scheduled treatments",
            viewMedLog: "View Log history",
            historyModal: {
                logged: "Logged",
                missed: "Missed *",
                window: "Current window",
                beforeStart: "Before start date",
                afterEnd: "After end date",
                bottomText: "Logs outside the treatment's current dates are kept but flagged — edit or remove them here if they no longer apply.",
                bottomText2: "* Does not include today’s doses."
            },
            form: {
                name: "Treatment name",
                startDate: "Start date",
                vet: "Prescribed by",
                medicine: {
                    title: "Medicine {index}",
                    name: "Medicine name",
                    instructions: "Medication instruction",
                    frequency: {
                        label: "Medication frequency",
                        daily: "Daily",
                        twiceDaily: "Twice daily",
                        threeDaily: "Three times daily",
                        every48: "Every 48h",
                        custom: "Custom"
                    },
                    noEnd: "No end date",
                    endDate: "End date",
                    validationFrequency: "You must select a frequency",
                    cta: "Add medicine",
                    delete: "Delete medicine"
                }
            }
        },
        lumps: {
            form: {
                heading: "Add a lump",
                title: "Title",
                location: {
                    label: "Location",
                    left: "Left",
                    right: "Right"
                },
                size: "Size",
                status: {
                    label: "Status",
                    monitoring: "Monitoring",
                    checked: "Checked",
                    pending: "Pending lab results",
                    removed: "Removed",
                },
                state: {
                    label: "Nature",
                    malignant: "Malignant",
                    benign: "Benign",
                    unknown: "Unknown",
                },
                bodyMapControls: {
                    zoomLabel: "Zoom controls",
                    zoomIn: "Zoom in",
                    zoomOut: "Zoom out",
                    panLabel: "Pan controls",
                    panLeft: "Pan left",
                    panUp: "Pan up",
                    panDown: "Pan down",
                    panRight: "Pan right"
                },
                bodyRegions: {
                    instructions: {
                        action: "Tap the {species}",
                        detail: "to place the pin on the exact spot"
                    },
                    instructions2: "Or choose a body part directly:",
                    left: "Left",
                    Right: "Right",
                    snout: "{side} snout",
                    head: "{side} head",
                    ear: "{side} ear",
                    neckCollar: "{side} neck",
                    shoulder: "{side} shoulder",
                    back: "{side} back",
                    belly: "{side} belly",
                    flank: "{side} flank",
                    hip: "{side} hip",
                    frontLeg: "{side} front leg",
                    hindLeg: "{side} hind leg",
                    tail: "{side} tail",
                },
                sides: { left: "Left", right: "Right" },
                sidesFeminine: { left: "Left", right: "Right" },
            },
            trend: {
                up: "growing",
                down: "shrinking",
                stable: "stable",
            },
            currentSize: "current size",
            sinceFirstMeasured: "since first measured",
            checksLogged: "checks logged",
            addCheck: "Add a new check",
        },
        nextDueModal: {
            title: "When is the next dose due?",
            text: "Pick a date to keep your pet’s care on track.",
            skip: "Skip for now",
            dateOptions: {
                legend: "Choose an option to set the date automatically.",
                week: "1 week",
                month: "1 month",
                month2: "2 months",
                month3: "3 months",
                month6: "6 months",
                year: "1 year"
            }
        }
    },
    events: {
        thisMonth: "This month",
        nextAntiparasitic: "Next antiparasitic due",
        legend: "Legend",
        visits: "Vet visits",
        vaccines: "Vaccines",
        antiparasitics: "Antiparasitics",
        other: "Other events",
        weightLog: "Weight log",
        eventTag: {
            vaccine: "Vaccine",
            visit: "Vet visit",
            antiparasite: "Antiparasitic",
            other: "Other",
            weight: "Weight"
        },
        noUpcomingVisit: "No vet visit scheduled.",
        noEventText: "No upcoming care scheduled.",
        ics: {
            title: "Add to external calendar",
            download: "Download .ics file"
        }
    },
    toast: {
        dismiss: "Dismiss notification",
        success: {
            title: {
                generic: "Success",
                newUser: "Hi {name}!",
                loggedUser: "Welcome back!"
            },
            message: {
                userAuthenticated: "You have been successfully logged in.",
                usernameUpdated: "Your name has successfully be changed to {name}",
                userPictureUpdated: "Your profile picture has been successfully updated",
                petPictureUpdated: "{name}'s picture has been successfully updated",
                nameAdded: "{name} has been successfully added",
                nameUpdated: "{name} has been successfully updated",
                nameDeleted: "{name} has been successfully deleted",
                vaccineAdded: "{name}'s {type} successfully added",
                vaccineUpdated: "{name}'s {type} successfully updated",
                visitAdded: "{name}'s {title} successfully added",
                visitUpdated: "{name}'s {title} successfully updated",
                treatmentAdded: "{name}'s {title} successfully added",
                treatmentUpdated: "{name}'s {title} successfully updated",
                logAdded: "{name}'s {subtype} log successfully added",
                eventDeleted: "{name}'s {title} has been successfully deleted",
                logDeleted: "Log deleted",
                insuranceDeleted: "Insurance information deleted",
                markedDone: "All set, this care task has been completed.",
                insuranceUpdated: "{name}'s insurance information successfully updated",
                lumpAdded: "{name}'s new lump has been successfully registered",
                lumpUpdated: "{title} has been successfully updated",
                lumpDeleted: "{title} has been successfully deleted"
            },
        },
        error: {
            genericTitle: "Error",
            errorPicture: "Your picture could not be uploaded. Please try again",
            errorFile: "Your document could not be uploaded. Please try again",
            errorDeletionPicture: "Your picture could not be deleted. Please try again"
        }
    },
    dialog: {
        deleteGenericMsg: "This action cannot be undone. Are you sure you'd like to proceed?",
        deletePet: {
            title: "Delete {name} ?",
            message: "This will remove {name}'s profile and tracked information. This action cannot be undone. Are you sure you'd like to proceed?",
        },
        deleteRecord: {
            title: "Delete {name}'s {title} record?",
        },
        deleteWeight: {
            title: "Delete {name}'s weight record?",
        },
        deleteVisit: {
            title: "Delete vet visit?"
        },
        deleteVet: {
            title: "Delete {name} ?",
            message: "This will remove {name}'s contact information. This action cannot be undone. Are you sure you'd like to proceed?",
        },
        deleteTreatment: {
            title: "Delete {title}?",
            message: "This will permanently delete {name}'s {title} treatment. This action cannot be undone. Are you sure you'd like to proceed?",
        },
        deleteLump: {
            title: "Delete {title}?",
        },
        deletePicture: {
            title: "Delete picture ?",
        },
        deleteInsurance: {
            title: "Delete insurance information?"
        }
    },
    tsToDate: {
        today: "Today",
        tomorrow: "Tomorrow",
        yesterday: "Yesterday",
        daysAgo: "{number} days ago",
        daysUntil: "in {number} days",
        monthsUntil: "in {number} month",
        monthsAgo: "{number} month ago",
    }
};