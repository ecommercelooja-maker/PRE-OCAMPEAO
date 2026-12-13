// Dispara eventos de medição. As tags respeitam o Consent Mode v2: sem aceite no aviso de cookies, não gravam cookies.
// - GTM: o evento vai para o dataLayer (ex.: { event: "entrar_grupo", plataforma: "whatsapp" }); no painel do GTM,
//   crie um acionador "Evento personalizado" com o mesmo nome para disparar as tags.
// - Google tag direta (só com NEXT_PUBLIC_GADS_ID): `transport_type: "beacon"` garante o envio mesmo com a página
//   saindo para o WhatsApp/Telegram.
import { ADS_ID, ADS_ROTULO, GTM_ID } from "@/config";

type Janela = Window & { gtag?: (...a: unknown[]) => void; dataLayer?: unknown[] };

export function rastrear(evento: string, dados: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  const w = window as Janela;
  if (GTM_ID) (w.dataLayer = w.dataLayer || []).push({ event: evento, ...dados });
  if (ADS_ID) w.gtag?.("event", evento, { ...dados, transport_type: "beacon" });
  // TODO Meta Pixel: quando for ativado, o fbq("track", ...) correspondente entra aqui.
}

// Conversão do Google Ads: clique para entrar em um grupo.
export function converter() {
  if (typeof window === "undefined" || !ADS_ID || !ADS_ROTULO) return;
  (window as Janela).gtag?.("event", "conversion", { send_to: `${ADS_ID}/${ADS_ROTULO}`, transport_type: "beacon" });
}
