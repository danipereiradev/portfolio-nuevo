import { useEffect, useId, useRef } from 'react';
import { scheduleTrustindex } from '../utils/trustindex';

function TestimonialsBadge() {
  const generatedId = `ti-badge-${useId().replace(/:/g, '')}`;
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    box.inert = true;

    // Trustindex pinta primero el sello sin estilos (muy alto) y luego lo
    // encoge. Se enseña cuando ya tiene su tamaño final, para que no salte.
    const show = () => box.classList.add('is-ready');
    const check = () => {
      const header = box.querySelector<HTMLElement>('.ti-widget .ti-header');
      if (header && header.offsetHeight > 0 && header.offsetHeight <= 84) show();
    };
    const resize = new ResizeObserver(check);
    const mutation = new MutationObserver(() => {
      const header = box.querySelector('.ti-widget .ti-header');
      if (header) resize.observe(header);
    });
    mutation.observe(box, { childList: true, subtree: true });
    const fallback = window.setTimeout(show, 12000);
    scheduleTrustindex();

    return () => {
      resize.disconnect();
      mutation.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return (
    <div
      ref={boxRef}
      className='rd-ti-box pointer-events-none select-none'
    >
      <div
        id={generatedId}
        data-src='https://cdn.trustindex.io/loader.js?76436bd81d2628826956c318673'
      />
    </div>
  );
}

export default TestimonialsBadge;
