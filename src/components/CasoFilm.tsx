import { useEffect, useRef } from 'react';
import type { DetailFilm } from '../content/casos';

/** Video en loop que carga y corre solo mientras está en pantalla. Con
 *  movimiento reducido queda la imagen fija. */
export function CasoFilm({ film }: { film: DetailFilm }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <a className="caso-film" href={film.href} target="_blank" rel="noopener noreferrer">
      <video ref={ref} src={`/cases/${film.file}.mp4`} poster={`/cases/${film.file}.webp`} width={1120} height={700} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
      <strong>{film.title} <span aria-hidden="true">↗</span></strong>
      <span>{film.text}</span>
    </a>
  );
}
