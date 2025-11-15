"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  COUNTRY_CODES,
  formatPhoneNumber,
  validatePhoneNumber,
} from "@/lib/phone-utils";
import { createContact } from "@/server/createContact";
import { useRouter } from "next/navigation";

export function ReferralForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [countryCode, setCountryCode] = useState("1"); // Default to Peru
  const [phoneError, setPhoneError] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const r = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");
    setPhoneError("");

    const formData = new FormData(e.currentTarget);
    const phoneNumber = formData.get("phone_number") as string;

    if (!validatePhoneNumber(phoneNumber)) {
      setPhoneError("Por favor ingresa un número telefónico válido");
      setIsLoading(false);
      return;
    }

    const formattedPhone = formatPhoneNumber(phoneNumber, countryCode);

    const data = {
      first_name: formData.get("first_name") as string,
      last_name: formData.get("last_name") as string,
      phone_number: formattedPhone,
      email: formData.get("email") as string,
    };

    try {
      const res = await createContact(data, "referral_program");
      localStorage.setItem("user", JSON.stringify(res.data));
      r.push(`/${res.data.id}`);
      setMessage("¡Gracias! Tu registro ha sido recibido exitosamente.");
      formRef.current?.reset();
      setCountryCode("1");
    } catch (error) {
      setMessage(
        "Error al enviar el formulario. Por favor, intenta nuevamente.",
      );
      console.error("Form submission error:", error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="first_name"
              className="block text-sm font-medium text-foreground mb-2"
            >
              Nombre
            </label>
            <Input
              id="first_name"
              name="first_name"
              type="text"
              placeholder="Tu nombre"
              required
              className="w-full"
            />
          </div>
          <div>
            <label
              htmlFor="last_name"
              className="block text-sm font-medium text-foreground mb-2"
            >
              Apellido
            </label>
            <Input
              id="last_name"
              name="last_name"
              type="text"
              placeholder="Tu apellido"
              required
              className="w-full"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-foreground mb-2"
          >
            Correo Electrónico
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="tu@correo.com"
            required
            className="w-full"
          />
        </div>

        <div>
          <label
            htmlFor="country_code"
            className="block text-sm font-medium text-foreground mb-2"
          >
            País / Código de Área
          </label>
          <select
            id="country_code"
            value={countryCode}
            onChange={(e) => {
              setCountryCode(e.target.value);
              setPhoneError("");
            }}
            className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {COUNTRY_CODES.map((c) => (
              <option key={c.country} value={c.code}>
                {c.flag} {c.label} - {c.country}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="phone_number"
            className="block text-sm font-medium text-foreground mb-2"
          >
            Teléfono
          </label>
          <Input
            id="phone_number"
            name="phone_number"
            type="tel"
            placeholder="943056060"
            required
            className={`w-full ${phoneError ? "border-red-500" : ""}`}
          />
          {phoneError && (
            <p className="text-sm text-red-600 mt-1">{phoneError}</p>
          )}
        </div>

        {message && (
          <div
            className={`p-3 rounded-md text-sm text-center ${
              message.includes("Error")
                ? "bg-red-100 text-red-800"
                : "bg-green-100 text-green-800"
            }`}
          >
            {message}
          </div>
        )}

        <Button type="submit" disabled={isLoading} className="w-full">
          {isLoading ? "Enviando..." : "Registrarse"}
        </Button>
      </form>
    </div>
  );
}
