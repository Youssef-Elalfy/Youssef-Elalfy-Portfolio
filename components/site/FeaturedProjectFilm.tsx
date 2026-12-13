'use client';

import Image from 'next/image';
import { Play } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { useI18n } from '@/components/i18n/I18nProvider';
import type { ProjectFilm } from '@/types';
import styles from './featured-project.module.css';

export function FeaturedProjectFilm({ film }: { film: ProjectFilm }) {
  const { dict } = useI18n();
  const video = useRef<HTMLVideoElement>(null);
  const captionId = useId();
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (started) video.current?.focus({ preventScroll: true });
  }, [started]);

  function play() {
    const player = video.current;
    if (!player) return;
    player.src = film.video;
    setStarted(true);
    // Keep the play request inside the user's gesture. Native controls handle a blocked request.
    void player.play().catch(() => {});
  }

  return (
    <figure className={styles.showcaseFilm}>
      <div className={styles.showcaseFilmFrame}>
        <video
          ref={video}
          width={film.width}
          height={film.height}
          preload="none"
          playsInline
          controls={started}
          poster={started ? film.poster : undefined}
          aria-label={film.alt}
          aria-describedby={captionId}
          tabIndex={started ? 0 : -1}
        />
        {!started && (
          <>
            <Image src={film.poster} alt="" fill unoptimized loading="lazy" />
            <button type="button" className={styles.showcasePlay} onClick={play} aria-label={dict.caseStudy.gallery.filmPlay}>
              <Play size={24} fill="currentColor" aria-hidden="true" />
              <span dir="ltr" aria-hidden="true">0:30</span>
            </button>
          </>
        )}
      </div>
      <figcaption id={captionId}>{film.caption}</figcaption>
    </figure>
  );
}
