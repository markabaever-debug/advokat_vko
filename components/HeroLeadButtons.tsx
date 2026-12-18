"use client";

import { ui, type Lang } from "@/lib/i18n";
import { WhatsAppChoice } from "@/components/WhatsAppChoice";

// Кнопки «Позвонить»/«WhatsApp» в первом блоке («Документы», «Вопросы и ответы»).
// WhatsApp — окно выбора вида дела; события аналитики — глобальный LeadTracking (ссылки tel: и wa.me).
export function HeroLeadButtons({
  phoneCall,
  lang = "ru",
}: {
  phoneCall: string;
  waLink?: string; // прежняя прямая ссылка; оставлена, чтобы страницы не менять
  lang?: Lang;
}) {
  const t = ui[lang];
  return (
    <div className="ctaRow" style={{ marginTop: 20 }}>
      <a className="btn btnPrimary" href={`tel:${phoneCall}`}>
        📞 {t.call}
      </a>

      <WhatsAppChoice lang={lang} className="btn btnWA" ariaLabel={t.writeWhatsapp}>
        💬 {t.whatsapp}
      </WhatsAppChoice>
    </div>
  );
}
