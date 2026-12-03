import type { Metadata } from "next";
import { SUPPORT_WHATSAPP_DISPLAY, SUPPORT_WHATSAPP_LINK } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Conecta Direito | Voltamos em breve",
  robots: { index: false, follow: false },
};

export default function MaintenancePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background-secondary px-4">
      <div className="max-w-lg rounded-2xl border border-border bg-surface p-8 text-center shadow-sm">
        <p className="mb-2 text-small font-semibold uppercase tracking-wide text-primary">Conecta Direito</p>
        <h1 className="mb-4 text-h1 text-foreground">Estamos temporariamente fora do ar</h1>
        <p className="mb-6 text-foreground-secondary">
          A plataforma está suspensa por enquanto. Nenhum cadastro, caso ou pagamento está sendo
          recebido neste período. Seus dados continuam guardados com segurança.
        </p>
        <p className="text-small text-foreground-secondary">
          Dúvidas? Fale com a gente pelo WhatsApp{" "}
          <a
            href={`https://wa.me/${SUPPORT_WHATSAPP_LINK}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-primary underline"
          >
            {SUPPORT_WHATSAPP_DISPLAY}
          </a>
          .
        </p>
      </div>
    </main>
  );
}
