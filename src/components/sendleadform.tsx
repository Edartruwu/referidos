"use client";

import type React from "react";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { createContact } from "@/server/createContact";

interface FormData {
  nombre: string;
  telefono: string;
  email: string;
  interes: number;
  profesion: string;
}

export default function LeadForm({ lead_id }: { lead_id: string }) {
  const [formData, setFormData] = useState<FormData>({
    nombre: "",
    telefono: "",
    email: "",
    interes: 5,
    profesion: "",
  });

  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);

  const validateForm = () => {
    const newErrors: Partial<FormData> = {};

    if (!formData.nombre.trim()) {
      newErrors.nombre = "El nombre es obligatorio";
    }

    if (!formData.telefono.trim()) {
      newErrors.telefono = "El teléfono es obligatorio";
    } else if (!/^[\d\s\-+$$$$]+$/.test(formData.telefono)) {
      newErrors.telefono = "El teléfono no es válido";
    }

    if (!formData.email.trim()) {
      newErrors.email = "El email es obligatorio";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "El email no es válido";
    }

    if (!formData.profesion.trim()) {
      newErrors.profesion = "La profesión es obligatoria";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleInterestChange = (value: number[]) => {
    setFormData((prev) => ({
      ...prev,
      interes: value[0],
    }));
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (validateForm()) {
      console.log("Formulario enviado:", formData);
      try {
        await createContact(
          {
            email: formData.email,
            first_name: formData.nombre,
            last_name: "",
            phone_number: formData.telefono,
            interest_level: formData.interes,
            profession: formData.profesion,
          },
          lead_id,
        );
      } catch (error) {
        throw new Error(`${error}`);
      }

      setSubmitted(true);
    }
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="space-y-2">
          <CardTitle className="text-3xl font-bold text-slate-900">
            Formulario de Cliente Potencial
          </CardTitle>
          <CardDescription className="text-base">
            Cuéntanos sobre el, para poder gestionarlo juntos de la mejor
            manera.
          </CardDescription>
        </CardHeader>

        <CardContent>
          {submitted ? (
            <div className="text-center py-8">
              <div className="text-5xl mb-4">✓</div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">
                ¡Gracias por tu información!
              </h3>
              <p className="text-slate-600">
                Nos pondremos en contacto contigo pronto.
              </p>
            </div>
          ) : (
            <form
              action={"/create-checkout-session"}
              method="POST"
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* Nombre */}
              <div className="space-y-2">
                <Label
                  htmlFor="nombre"
                  className="text-slate-700 font-semibold"
                >
                  Nombre Completo *
                </Label>
                <Input
                  id="nombre"
                  name="nombre"
                  type="text"
                  placeholder="Juan García"
                  value={formData.nombre}
                  onChange={handleInputChange}
                  className={`border-slate-300 ${errors.nombre ? "border-red-500" : ""}`}
                  required
                />
                {errors.nombre && (
                  <p className="text-red-500 text-sm">{errors.nombre}</p>
                )}
              </div>

              {/* Teléfono */}
              <div className="space-y-2">
                <Label
                  htmlFor="telefono"
                  className="text-slate-700 font-semibold"
                >
                  Teléfono *
                </Label>
                <Input
                  id="telefono"
                  name="telefono"
                  type="tel"
                  placeholder="+34 123 456 789"
                  value={formData.telefono}
                  onChange={handleInputChange}
                  className={`border-slate-300 ${errors.telefono ? "border-red-500" : ""}`}
                  required
                />
                {errors.telefono && (
                  <p className="text-red-500 text-sm">{errors.telefono}</p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <Label htmlFor="email" className="text-slate-700 font-semibold">
                  Correo Electrónico *
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="juan@ejemplo.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`border-slate-300 ${errors.email ? "border-red-500" : ""}`}
                  required
                />
                {errors.email && (
                  <p className="text-red-500 text-sm">{errors.email}</p>
                )}
              </div>

              {/* Profesión */}
              <div className="space-y-2">
                <Label
                  htmlFor="profesion"
                  className="text-slate-700 font-semibold"
                >
                  A qué se dedica *
                </Label>
                <Textarea
                  id="profesion"
                  name="profesion"
                  placeholder="Ejemplo: Dueño de Negocio, Inversor, etc."
                  value={formData.profesion}
                  onChange={handleInputChange}
                  className={`border-slate-300 resize-none ${errors.profesion ? "border-red-500" : ""}`}
                  rows={3}
                  required
                />
                {errors.profesion && (
                  <p className="text-red-500 text-sm">{errors.profesion}</p>
                )}
              </div>

              {/* Interés */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-slate-700 font-semibold">
                    ¿Qué tan interesado estás? *
                  </Label>
                  <span className="text-2xl font-bold text-slate-900">
                    {formData.interes}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-slate-500 font-medium">
                    Poco
                  </span>
                  <Slider
                    value={[formData.interes]}
                    onValueChange={handleInterestChange}
                    min={1}
                    max={10}
                    step={1}
                    className="flex-1"
                  />
                  <span className="text-xs text-slate-500 font-medium">
                    Muy interesado
                  </span>
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2 h-11 transition-colors"
              >
                Enviar Información
              </Button>
            </form>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
