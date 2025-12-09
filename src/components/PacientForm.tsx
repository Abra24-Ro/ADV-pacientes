import { useForm } from "react-hook-form";
import { ErrorForm } from "./ErrorForm";
import type { DraftPacient } from "../types";
import { usePacientStore } from "../store/store";
import { sleep } from "../utils/sleep";
import { useEffect, useState } from "react";
import { Loader } from "lucide-react";
import { toast } from "sonner";

export const PacientForm = () => {
  const { addPacient, updatePacient } = usePacientStore();
  const activeId = usePacientStore((state) => state.activeId);
  const patients = usePacientStore((state) => state.patients);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<DraftPacient>();

  // Rellenar formulario si hay paciente activo
  useEffect(() => {
    if (activeId) {
      const activePatient = patients.find((p) => p.id === activeId);
      if (activePatient) {
        setValue("name", activePatient.name);
        setValue("caretaker", activePatient.caretaker);
        setValue("email", activePatient.email);
        setValue("date", activePatient.date);
        setValue("symptoms", activePatient.symptoms);
      }
    } else {
      reset();
    }
  }, [activeId, patients, setValue, reset]);

  const submitPatient = async (data: DraftPacient) => {
    setLoading(true);
    await sleep(1500); // simula petición

    if (activeId) {
      updatePacient(data);
      toast.success("Paciente actualizado correctamente", {
        position: "top-center",
      });
    } else {
      addPacient(data);
      toast.success("Paciente registrado correctamente", {
        position: "top-center",
      });
    }

    reset();
    setLoading(false);
  };

  return (
    <div  className="w-full max-w-2xl mx-auto">
      {/* Título */}
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-gray-900">
          {activeId ? "Editar Paciente" : "Registro de Pacientes"}
        </h2>
        <p className="text-gray-600 mt-2">
          {activeId ? (
            "Modifica la información del paciente."
          ) : (
            <>
              Añade nuevos pacientes y{" "}
              <span className="text-blue-600 font-semibold">
                gestiona su historial clínico
              </span>
            </>
          )}
        </p>
      </div>

      {/* Formulario */}
      <form
        id="pacient-form"
        onSubmit={handleSubmit(submitPatient)}
        className="bg-white border border-gray-200 shadow-md rounded-2xl p-8 space-y-6 transition-all duration-300 hover:shadow-lg"
        noValidate
      >
        {/** Campos de formulario **/}
        {[
          {
            label: "Paciente",
            name: "name",
            type: "text",
            placeholder: "Nombre del paciente",
          },
          {
            label: "Propietario",
            name: "caretaker",
            type: "text",
            placeholder: "Nombre del propietario",
          },
          {
            label: "Email",
            name: "email",
            type: "email",
            placeholder: "Correo de contacto",
          },
          { label: "Fecha de ingreso", name: "date", type: "date" },
        ].map((field) => (
          <div key={field.name}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {field.label}
            </label>
            <input
              type={field.type}
              placeholder={field.placeholder}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              {...register(field.name as keyof DraftPacient, {
                required: `${field.label} es obligatorio`,
                ...(field.name === "email" && {
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Email no válido",
                  },
                }),
              })}
            />
            {errors[field.name as keyof DraftPacient] && (
              <ErrorForm>
                {errors[field.name as keyof DraftPacient]?.message}
              </ErrorForm>
            )}
          </div>
        ))}

        {/** Síntomas **/}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Síntomas
          </label>
          <textarea
            placeholder="Descripción de los síntomas"
            className="w-full p-3 border border-gray-300 rounded-lg h-28 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            {...register("symptoms", {
              required: "Los síntomas son obligatorios",
              minLength: { value: 10, message: "Mínimo 10 caracteres" },
              maxLength: { value: 300, message: "Máximo 300 caracteres" },
            })}
          />
          {errors.symptoms && <ErrorForm>{errors.symptoms.message}</ErrorForm>}
        </div>

        {/** Botón **/}
        <button
          disabled={loading}
          type="submit"
          className="cursor-pointer w-full flex items-center justify-center gap-2 bg-blue-600 text-white p-3 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
        >
          {loading && <Loader className="w-5 h-5 animate-spin" />}
          {activeId
            ? loading
              ? "Actualizando..."
              : "Actualizar Paciente"
            : loading
            ? "Guardando..."
            : "Guardar Paciente"}
        </button>
      </form>
    </div>
  );
};
