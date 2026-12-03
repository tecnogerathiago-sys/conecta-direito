import { LegalArea, Urgency } from "@prisma/client";

export const LEGAL_AREA_LABELS: Record<LegalArea, string> = {
  TRABALHISTA: "Trabalhista",
  FAMILIA: "Família",
  CONSUMIDOR: "Consumidor",
  CIVEL: "Cível",
  CRIMINAL: "Criminal",
  EMPRESARIAL: "Empresarial",
  PREVIDENCIARIO: "Previdenciário",
  TRIBUTARIO: "Tributário",
  OUTROS: "Outros",
};

export const URGENCY_LABELS: Record<Urgency, string> = {
  BAIXA: "Posso esperar",
  MEDIA: "Preciso em breve",
  ALTA: "É urgente",
};

// Estados brasileiros para o seletor de região
export const BRAZILIAN_STATES = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO",
  "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI",
  "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
] as const;

// Número máximo de advogados que podem manifestar interesse na mesma causa.
// Regra de produto (evitar sobrecarregar o cliente com contatos), não uma
// cota "comprável" — qualquer advogado assinante pode manifestar interesse
// enquanto houver vaga.
export const MAX_INTERESTS_PER_LEAD = 5;

// Integração com o Mercado Pago (assinaturas). DESLIGADA enquanto o site
// está em suspensão (ver MAINTENANCE_MODE) — ninguém consegue iniciar
// cobrança, nem por cartão nem por Pix. Religar junto com a suspensão.
export const PAYMENTS_ENABLED = false;

// Site em suspensão: com true, src/middleware.ts mostra a página
// /manutencao no lugar de todas as páginas e responde 503 em todas as
// APIs (inclusive o cron de renovação Pix, que assim não gera cobrança
// nova). Só o webhook do Mercado Pago continua aceito, pra registrar
// algum pagamento antigo que ainda chegue. Pra reabrir o site: false aqui
// e PAYMENTS_ENABLED = true, e publicar.
export const MAINTENANCE_MODE = true;

// Número de suporte — usado tanto na seção "Precisa de ajuda?" da landing
// quanto no botão flutuante do WhatsApp (exibido em todas as páginas).
export const SUPPORT_WHATSAPP_DISPLAY = "(11) 95285-4008";
export const SUPPORT_WHATSAPP_LINK = "5511952854008";

// Tag do Google Ads (gtag.js) — carregada em todas as páginas via
// GoogleAdsTag no layout raiz. Não é segredo (é um id público de
// rastreamento), por isso fica direto no código em vez de env var.
export const GOOGLE_ADS_ID = "AW-18393558579";

// Cartão desligado temporariamente: em produção, toda cobrança recorrente
// por cartão está voltando cc_rejected_high_risk do Mercado Pago (banco
// emissor recusando por validação de segurança própria dele, não algo do
// nosso lado) — confirmado com vários bancos/contas diferentes. Pix
// continua funcionando normalmente. Reativar assim que o motivo for
// esclarecido com o Mercado Pago / bancos emissores.
export const CARD_PAYMENTS_ENABLED = false;
