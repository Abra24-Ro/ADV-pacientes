import { PawPrint } from "lucide-react";

export const Header = () => {
  return (
    <header className="w-full  backdrop-blur-md mb-10 bg-white/70 border-b border-gray-200">
      <div className="container mx-auto py-4 flex items-center justify-center gap-3">
        <PawPrint className="h-8 w-8 text-blue-600" strokeWidth={1.5} />

        <h1 className="text-2xl font-semibold text-gray-900">
          Seguimiento de Pacientes
        </h1>
      </div>
    </header>
  );
};
