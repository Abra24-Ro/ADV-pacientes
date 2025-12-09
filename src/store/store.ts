import { create } from "zustand";
import type { DraftPacient, Pacient } from "../types";
import { v4 as uuidv4 } from "uuid";
import { toast } from "sonner";
import { devtools, persist } from "zustand/middleware";

type PacientState = {
  patients: Pacient[];
  activeId: Pacient["id"] | null;
  addPacient: (data: DraftPacient) => void;
  deletePatient: (id: Pacient["id"]) => void;
  getPatientById: (id: Pacient["id"]) => void;
  updatePacient: (data: DraftPacient) => void;
};

const createPacient = (patient: DraftPacient): Pacient => {
  return {
    ...patient,
    id: uuidv4(),
  };
};

export const usePacientStore = create<PacientState>()(
  devtools(
    persist(
      (set) => ({
        patients: [],
        activeId: null,

        addPacient: (data: DraftPacient) => {
          const newPacient = createPacient(data);
          set((state) => ({
            patients: [...state.patients, newPacient],
          }));
          toast.success("Paciente agregado correctamente", {
            position: "top-center",
          });
        },

        deletePatient: (id) => {
          const confirmDelete = window.confirm(
            "¿Estás seguro de eliminar este paciente?"
          );
          if (!confirmDelete) return;

          set((state) => ({
            patients: state.patients.filter((patient) => patient.id !== id),
          }));
          toast.success("Paciente eliminado correctamente", {
            position: "top-center",
          });
        },

        getPatientById: (id) => {
          set(() => ({ activeId: id }));
        },

        updatePacient: (data) => {
          set((state) => {
            if (!state.activeId) return state;

            const updatedPatients = state.patients.map((patient) =>
              patient.id === state.activeId ? { ...patient, ...data } : patient
            );

            return {
              patients: updatedPatients,
              activeId: null,
            };
          });
        },
      }),
      {
        name: "pacient-storage",
      }
    )
  )
);
