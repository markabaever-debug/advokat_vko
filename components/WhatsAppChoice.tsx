"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ui, type Lang } from "@/lib/i18n";

const WA_NUMBER = "77775430791";

export function waHref(text: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

type Props = {
  lang?: Lang;
  className: string;
  title?: string;
  ariaLabel: string;
  children: ReactNode;
};

// Кнопка WhatsApp с окном выбора вида дела: каждый вариант — ссылка wa.me с готовым текстом.
// Событие lead_whatsapp_click отправляет глобальный LeadTracking при клике по ссылке-варианту
// (кнопка-открывашка — <button>, её он не считает): одно событие на реальный переход в WhatsApp.
// Окно закрывается по Esc, по клику вне него и после выбора варианта.
export function WhatsAppChoice({ lang = "ru", className, title, ariaLabel, children }: Props) {
  const t = ui[lang];
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const firstOption = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    firstOption.current?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className={className}
        title={title}
        aria-label={ariaLabel}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        {children}
      </button>
      {open && // окно — только после нажатия (в браузере), поэтому document доступен
        createPortal(
          <div className="waChoiceBackdrop" onClick={close}>
            <div
              className="waChoice"
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="waChoiceHead">
                <span id={titleId} className="waChoiceTitle">{t.waChoiceTitle}</span>
                <button type="button" className="waChoiceClose" aria-label={t.waChoiceClose} onClick={close}>
                  ✕
                </button>
              </div>
              <div className="waChoiceList">
                {t.waChoices.map((c, i) => (
                  <a
                    key={c.label}
                    ref={i === 0 ? firstOption : undefined}
                    href={waHref(c.text)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btnWA waChoiceItem"
                    onClick={() => setOpen(false)}
                  >
                    {c.label}
                  </a>
                ))}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
