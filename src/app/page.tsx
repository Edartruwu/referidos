import { ReferralForm } from "@/components/referral-form";

export default function ReferralsPage() {
  return (
    <main className="min-h-screen bg-linear-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl">
        <div className="bg-white dark:bg-slate-900 rounded-lg shadow-lg p-8 md:p-12">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Programa de Referidos
            </h1>
            <p className="text-lg text-muted-foreground">
              Registrate a nuestro programa de referidos, ingresa tus datos.
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-6 md:p-8">
            <ReferralForm />
          </div>

          <div className="mt-8 pt-6 border-t border-border text-center text-sm text-muted-foreground">
            <p>
              Al registrarte, aceptas nuestros términos y condiciones de
              privacidad.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
