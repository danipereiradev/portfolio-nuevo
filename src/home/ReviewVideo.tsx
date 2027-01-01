import { useRef, useState } from 'react';
import { trackPlayReviewVideo } from '../utils/analytics';

/** Testimonio de Juanvi. El vídeo no se descarga hasta que alguien lo pide. */
export default function ReviewVideo({ label, role }: { label: string; role: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const tracked = useRef(false);
  const [playing, setPlaying] = useState(false);

  const play = async () => {
    const video = ref.current;
    if (!video) return;
    setPlaying(true);
    try {
      await video.play();
    } catch {
      setPlaying(false);
      return;
    }
    if (tracked.current) return;
    tracked.current = true;
    trackPlayReviewVideo({ videoName: 'Juanvi Raga', company: 'Hoy Viajamos' });
  };

  return (
    <figure className='hm-video'>
      <div>
        <video
          ref={ref}
          width={720}
          height={1280}
          preload='none'
          playsInline
          controls={playing}
          onEnded={() => setPlaying(false)}
        >
          <source src='/video/juanvi-testimonio.mp4' type='video/mp4' />
        </video>
        {playing ? null : (
          <button type='button' onClick={play}>
            <img
              src='/video/juanvi-testimonio.webp'
              alt=''
              width={720}
              height={1280}
              loading='lazy'
            />
            <span>{label}</span>
          </button>
        )}
      </div>
      <figcaption>
        <strong>Juanvi Raga</strong>
        {role}
      </figcaption>
    </figure>
  );
}
