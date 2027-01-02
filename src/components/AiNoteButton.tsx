import { useEffect, useRef, useState } from 'react';
import { usePrefs } from '../redesign/prefs';

/** Círculo flotante «IA»: al pasar el ratón o tocarlo cuenta cómo usamos la IA. */
export default function AiNoteButton() {
  const { t } = usePrefs();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onOutside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onOutside);
    };
  }, [open]);

  // Con ratón manda el hover, así que el clic no lo cierra. Con el dedo o el teclado, alterna.
  const hovering = useRef(false);

  return (
    <aside
      ref={root}
      className='hm-ai'
      aria-label={t('Uso de la IA en 36web', 'How 36web uses AI')}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse') return;
        hovering.current = true;
        setOpen(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== 'mouse') return;
        hovering.current = false;
        setOpen(false);
      }}
    >
      <button
        type='button'
        className='hm-ai-btn'
        aria-expanded={open}
        aria-controls='aviso-ia'
        aria-label={t('IA: cómo la usamos', 'AI: how we use it')}
        onClick={() => setOpen((v) => hovering.current || !v)}
      >
        {t('IA', 'AI')}
      </button>
      <div id='aviso-ia' className='hm-ai-note' hidden={!open}>
        {open ? (
          <p>
            {t(
              'En 36web somos partidarios de un uso responsable de la IA. Utilizamos Claude Code y Codex para automatizar procesos repetitivos y trabajar más rápido, y eso se ve reflejado en el precio final. El diseño y las decisiones creativas son cosa nuestra.',
              'At 36web we believe in using AI responsibly. We use Claude Code and Codex to automate repetitive processes and work faster, and that is reflected in the final price. The design and the creative decisions are ours.',
            )}
          </p>
        ) : null}
      </div>
    </aside>
  );
}
