import { usePacientStore } from "../store/store";
import type { Pacient } from "../types";
import { Activity, Edit2, Trash2, Mail, User } from "lucide-react";

interface Props {
  patient: Pacient;
}

export const PatientDetail = ({ patient }: Props) => {
  const { deletePatient, getPatientById } = usePacientStore();

  const handleEdit = () => {
    getPatientById(patient.id);

    // Scroll al formulario
    const form = document.getElementById("pacient-form");
    if (form) {
      form.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="bg-white border border-gray-200 shadow-md rounded-2xl p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      {/* Header tarjeta */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-4 gap-2 md:gap-0">
        <div className="flex items-center gap-3">
          <User className="w-6 h-6 text-blue-500" strokeWidth={1.5} />
          <h3 className="text-xl font-semibold text-gray-900">{patient.name}</h3>
        </div>
        <span className="text-sm text-gray-500">{patient.date}</span>
      </div>

      {/* Info paciente */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700 mb-6">
        <p className="flex items-center gap-2">
          <User className="w-4 h-4 text-gray-500" strokeWidth={1.5} />
          <span className="font-medium text-gray-800">Propietario:</span> {patient.caretaker}
        </p>
        <p className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-gray-500" strokeWidth={1.5} />
          <span className="font-medium text-gray-800">Email:</span> {patient.email}
        </p>
        <p className="flex items-start gap-2 col-span-1 md:col-span-2">
          <Activity className="w-4 h-4 text-gray-500 mt-0.5" strokeWidth={1.5} />
          <span className="font-medium text-gray-800">Síntomas:</span> {patient.symptoms}
        </p>
      </div>

      {/* Separador */}
      <div className="border-t border-gray-200 mb-4"></div>

      {/* Acciones */}
      <div className="flex flex-wrap gap-3 justify-end">
        <button
          onClick={handleEdit}
          className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 hover:bg-blue-100 hover:text-blue-800 rounded-xl font-medium shadow-sm transition-all duration-200"
        >
          <Edit2 className="w-4 h-4" strokeWidth={1.5} /> Editar
        </button>
        <button
          onClick={() => deletePatient(patient.id)}
          className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-800 rounded-xl font-medium shadow-sm transition-all duration-200"
        >
          <Trash2 className="w-4 h-4" strokeWidth={1.5} /> Eliminar
        </button>
      </div>
    </div>
  );
};
