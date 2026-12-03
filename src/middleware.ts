import { NextRequest, NextResponse } from "next/server";
import { MAINTENANCE_MODE } from "@/lib/constants";

const MAINTENANCE_PATH = "/manutencao";

// Rotas de API que continuam funcionando mesmo com o site suspenso.
// O webhook fica liberado só para registrar algum pagamento antigo que
// ainda chegue do Mercado Pago — não dá pra iniciar cobrança nova por ele.
const API_ALLOWLIST = ["/api/payments/webhook"];

export function middleware(req: NextRequest) {
  if (!MAINTENANCE_MODE) return NextResponse.next();

  const { pathname } = req.nextUrl;

  // Arquivos estáticos (imagens, ícones etc.) passam direto.
  if (/\.[a-zA-Z0-9]+$/.test(pathname)) return NextResponse.next();

  if (pathname.startsWith("/api/")) {
    if (API_ALLOWLIST.some((p) => pathname.startsWith(p))) return NextResponse.next();
    return NextResponse.json(
      { error: "O Conecta Direito está temporariamente suspenso." },
      { status: 503 },
    );
  }

  if (pathname === MAINTENANCE_PATH) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = MAINTENANCE_PATH;
  url.search = "";
  return NextResponse.rewrite(url, { status: 503 });
}

export const config = {
  // Tudo, menos os arquivos internos do Next.
  matcher: ["/((?!_next/static|_next/image).*)"],
};
