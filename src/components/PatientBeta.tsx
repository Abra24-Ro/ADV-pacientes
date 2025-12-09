import type { Pacient } from "../types";
import { useState } from "react";
import { User, Mail, Activity, ChevronDown, ChevronUp } from "lucide-react";

interface Props {
  patient: Pacient;
}

export const PatientBeta = ({ patient }: Props) => {
  const [showSymptoms, setShowSymptoms] = useState(true);

  return (
    <div className="bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 shadow-sm rounded-2xl p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      {/* Header */}
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-lg font-semibold text-blue-900">{patient.name}</h3>
        <span className="text-sm text-blue-500">{patient.date}</span>
      </div>

      {/* Info paciente */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-blue-900 text-sm">
        <p className="flex items-center gap-1">
          <User className="w-4 h-4 text-blue-600" strokeWidth={1.5} />
          <span className="font-medium">Propietario:</span> {patient.caretaker}
        </p>
        <p className="flex items-center gap-1">
          <Mail className="w-4 h-4 text-blue-600" strokeWidth={1.5} />
          <span className="font-medium">Email:</span> {patient.email}
        </p>

        {/* Síntomas desplegable */}
        <div className="col-span-1 md:col-span-2">
          <button
            onClick={() => setShowSymptoms(!showSymptoms)}
            className="flex items-center gap-2 text-blue-700 font-medium mb-1 hover:text-blue-900 transition-colors"
          >
            <Activity className="w-4 h-4" strokeWidth={1.5} />
            Síntomas
            {showSymptoms ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>
          {showSymptoms && (
            <p className="text-blue-800 text-sm border border-blue-100 rounded-lg p-2 bg-blue-50">
              {patient.symptoms}
            </p>
          )}
        </div>
      </div>

      {/* Badge estilo moderno */}
      <div className="flex justify-end mt-3">
        <span className="text-xs bg-blue-200 text-blue-800 px-3 py-1 rounded-full font-semibold shadow-sm">
          Beta
        </span>
      </div>
    </div>
  );
};
