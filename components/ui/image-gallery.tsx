import { useEffect, useRef, useState } from "react";
import type { ProjectImage } from "@/data/projects.data";
import { responsiveImage } from "@/utils/images";
import { Icon } from "./icon";
export function ImageGallery({
  images,
  labels,
  title,
}: {
  images: ProjectImage[];
  labels: string[];
  title: string;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const close = () => {
    setSelected(null);
    setPlaying(false);
  };
  useEffect(() => {
    setSelected(null);
    setPlaying(false);
  }, [title]);
  useEffect(() => {
    if (selected === null) return;
    const current = dialog.current;
    trigger.current = document.activeElement as HTMLElement;
    current?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      current?.close();
      document.body.style.overflow = previous;
      trigger.current?.focus({ preventScroll: true });
    };
  }, [selected !== null]);
  useEffect(() => {
    if (!playing || selected === null) return;
    const timer = window.setInterval(
      () =>
        setSelected((index) =>
          index === null ? null : (index + 1) % images.length,
        ),
      5000,
    );
    return () => window.clearInterval(timer);
  }, [playing, selected === null, images.length]);
  const move = (direction: number) =>
    setSelected((index) =>
      index === null
        ? null
        : (index + direction + images.length) % images.length,
    );
  return (
    <>
      <div className="screenshot-grid">
        {images.map((image, index) => (
          <button
            className="screenshot-card"
            type="button"
            key={image.id}
            onClick={() => setSelected(index)}
            aria-label={"Enlarge " + title + " screenshot " + (index + 1)}
          >
            <span className="screenshot-image">
              <img
                {...responsiveImage(
                  image.src,
                  "(min-width: 1100px) 350px, (min-width: 640px) 45vw, 90vw",
                )}
                alt={
                  title +
                  " - " +
                  (labels[index] ?? "Application view " + (index + 1))
                }
                loading="lazy"
                decoding="async"
              />
              <span className="screenshot-expand">
                <Icon name="expand" />
              </span>
            </span>
            <span className="screenshot-caption">
              <span>{String(index + 1).padStart(2, "0")}</span>
              {labels[index] ?? "Application view " + (index + 1)}
            </span>
          </button>
        ))}
      </div>
      {selected !== null && (
        <dialog
          ref={dialog}
          className="lightbox"
          aria-label={title + " screenshot viewer"}
          onCancel={close}
          onClick={(event) => {
            if (event.target === event.currentTarget) close();
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              move(-1);
            }
            if (event.key === "ArrowRight") {
              event.preventDefault();
              move(1);
            }
          }}
        >
          <div className="lightbox-panel">
            <div className="lightbox-toolbar">
              <p aria-live="polite">
                {title}
                <span>
                  {selected + 1} / {images.length}
                </span>
              </p>
              <div>
                <button
                  type="button"
                  className="icon-button"
                  onClick={() => setPlaying(!playing)}
                  aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                >
                  <Icon name={playing ? "pause" : "play"} />
                </button>
                <button
                  type="button"
                  className="icon-button"
                  onClick={close}
                  aria-label="Close screenshot viewer"
                  autoFocus
                >
                  <Icon name="close" />
                </button>
              </div>
            </div>
            <div className="lightbox-image">
              <button
                type="button"
                className="icon-button gallery-previous"
                onClick={() => move(-1)}
                aria-label="Previous screenshot"
              >
                <Icon name="left" />
              </button>
              <img
                {...responsiveImage(images[selected].src, "95vw", true)}
                alt={
                  title +
                  " - " +
                  (labels[selected] ?? "Application view " + (selected + 1))
                }
                loading="eager"
                decoding="async"
              />
              <button
                type="button"
                className="icon-button gallery-next"
                onClick={() => move(1)}
                aria-label="Next screenshot"
              >
                <Icon name="right" />
              </button>
            </div>
            <p className="lightbox-caption">
              {labels[selected] ?? "Application view " + (selected + 1)}
              <span>Use arrow keys to browse &middot; Escape to close</span>
            </p>
          </div>
        </dialog>
      )}
    </>
  );
}
