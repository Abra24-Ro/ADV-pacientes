import { useState } from "react";
import { patientsData } from "../data/pacients.data";
import { usePacientStore } from "../store/store";
import { EmptyPatients } from "./EmptyPatients";
import { PatientBeta } from "./PatientBeta";
import { PatientDetail } from "./PatientDetail";
import { ChevronDown, ChevronUp } from "lucide-react";

export const PacientList = () => {
  const { patients } = usePacientStore();
  const [showBeta, setShowBeta] = useState(false);

  if (patients.length === 0) {
    return <EmptyPatients />;
  }

  return (
    <div className="flex flex-col gap-12">
      {/* Pacientes reales */}
      <section className="flex flex-col gap-8">
        <h2 className="text-2xl font-semibold text-gray-900 border-b border-gray-300 pb-2">
          Lista de Pacientes
        </h2>
        <div className="flex flex-col gap-6">
          {patients.map((patient) => (
            <PatientDetail key={patient.id} patient={patient} />
          ))}
        </div>
      </section>

      {/* Pacientes de prueba desplegable */}
      {patientsData.length > 0 && (
        <section className="flex flex-col gap-4">
          <button
            onClick={() => setShowBeta(!showBeta)}
            className="flex justify-between items-center text-2xl font-semibold text-gray-900 border-b border-gray-300 pb-2 hover:text-blue-600 transition-colors"
          >
            Pacientes de prueba
            {showBeta ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
          </button>

          {showBeta && (
            <div className="flex flex-col gap-4 mt-4">
              {patientsData.map((patient) => (
                <PatientBeta key={patient.id} patient={patient} />
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
