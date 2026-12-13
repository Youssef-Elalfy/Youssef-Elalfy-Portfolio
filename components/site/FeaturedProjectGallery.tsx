'use client';

import { createContext, useContext, useRef, useState, type ReactNode } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { ProjectImage } from '@/types';
import { useI18n } from '@/components/i18n/I18nProvider';
import { format } from '@/i18n';
import styles from './featured-project.module.css';

const GalleryContext = createContext<((index: number, trigger: HTMLButtonElement) => void) | null>(null);

export function ProjectMedia({ images, title, children }: { images: ProjectImage[]; title: string; children: ReactNode }) {
  const { dict, dir } = useI18n();
  const t = dict.caseStudy.gallery;
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const current = selected === null ? undefined : images[selected];
  const rtl = dir === 'rtl';

  function openImage(index: number, button: HTMLButtonElement) {
    trigger.current = button;
    setSelected(index);
    dialog.current?.showModal();
  }

  function step(direction: number) {
    setSelected(index => index === null ? index : (index + direction + images.length) % images.length);
  }

  return (
    <GalleryContext.Provider value={openImage}>
      {children}
      {images.length > 0 && (
        <dialog
          ref={dialog}
          className={styles.dialog}
          aria-label={format(t.dialog, { title })}
          onClose={() => {
            setSelected(null);
            touchStart.current = null;
            trigger.current?.focus({ preventScroll: true });
          }}
          onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
          onKeyDown={event => {
            if (images.length < 2 || !['ArrowRight', 'ArrowLeft'].includes(event.key)) return;
            event.preventDefault();
            step((event.key === 'ArrowRight') !== rtl ? 1 : -1);
          }}
        >
          <div className={styles.dialogBody}>
            <div className={styles.dialogControls}>
              <span aria-live="polite">{selected !== null && format(t.counter, { title, n: selected + 1, total: images.length })}</span>
              <button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label={t.close}><X size={20} aria-hidden="true" /></button>
            </div>
            {current && (
              <>
                <div
                  className={styles.dialogImage}
                  onTouchStart={event => {
                    const touch = event.touches[0];
                    touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
                  }}
                  onTouchCancel={() => { touchStart.current = null; }}
                  onTouchEnd={event => {
                    const start = touchStart.current;
                    touchStart.current = null;
                    if (!start || images.length < 2) return;
                    const touch = event.changedTouches[0];
                    const dx = touch.clientX - start.x;
                    const dy = touch.clientY - start.y;
                    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
                      step((dx < 0) !== rtl ? 1 : -1);
                    }
                  }}
                >
                  <Image key={current.src} src={current.src} alt={current.alt} width={current.width} height={current.height} unoptimized />
                </div>
                <div className={styles.dialogFooter}>
                  <p>{current.caption}</p>
                  {images.length > 1 && (
                    <div>
                      <button type="button" onClick={() => step(-1)} aria-label={t.previous}><ChevronLeft size={20} className="flip-rtl" aria-hidden="true" /></button>
                      <button type="button" onClick={() => step(1)} aria-label={t.next}><ChevronRight size={20} className="flip-rtl" aria-hidden="true" /></button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </dialog>
      )}
    </GalleryContext.Provider>
  );
}

export function ProjectImageButton({ image, index, sizes, cover = false }: { image: ProjectImage; index: number; sizes: string; cover?: boolean }) {
  const openImage = useContext(GalleryContext);
  const t = useI18n().dict.caseStudy.gallery;

  return (
    <button
      type="button"
      className={styles.imageButton}
      aria-haspopup="dialog"
      onClick={event => openImage?.(index, event.currentTarget)}
      aria-label={format(t.enlargeAria, { alt: image.alt })}
    >
      <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes} priority={cover} />
      <span className={styles.enlarge} aria-hidden="true"><Maximize2 size={14} />{cover && t.enlarge}</span>
    </button>
  );
}
