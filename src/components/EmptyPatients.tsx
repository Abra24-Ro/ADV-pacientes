import { Users } from "lucide-react";

export const EmptyPatients = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <Users className="w-16 h-16 text-blue-500 mb-4" strokeWidth={1.5} />
      <h2 className="text-2xl font-semibold text-gray-900 mb-2">
        No hay pacientes aún
      </h2>
      <p className="text-gray-600 max-w-xs">
        Aquí aparecerán los pacientes que registres.  
        Comienza agregando un paciente usando el formulario.
      </p>
    </div>
  );
};
