import { AlertCircle } from "lucide-react";

export const ErrorForm = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="
      flex items-start gap-2 
      bg-red-50 border border-red-300 text-red-700 
      px-4 py-3 rounded-md mt-2
    ">
      <AlertCircle className="w-5 h-5 mt-0.5 text-red-600" strokeWidth={1.7} />
      <p className="text-sm leading-snug">{children}</p>
    </div>
  );
};
