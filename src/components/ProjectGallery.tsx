import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type Item = { src: string; caption: string };
type Props = {
  items: Item[];
  labels: { open: string; close: string; previous: string; next: string };
};

export function ProjectGallery({ items, labels }: Props) {
  const [active, setActive] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (active !== null && !node.open) node.showModal();
    if (active === null && node.open) node.close();
  }, [active]);
  const move = (step: number) => setActive((value) => value === null ? null : (value + step + items.length) % items.length);
  return <>
    <div className="gallery">
      {items.map((item, index) => <figure className="gallery-item" key={item.src}>
        <button className="gallery-trigger" onClick={() => setActive(index)} aria-label={`${labels.open}: ${item.caption}`}>
          <img src={item.src} alt={item.caption} loading="lazy" decoding="async" />
        </button>
        <figcaption>{item.caption}</figcaption>
      </figure>)}
    </div>
    <dialog className="gallery-dialog" ref={dialog} aria-label={labels.open}
      onClose={() => setActive(null)}
      onClick={(event) => { if (event.target === dialog.current) setActive(null); }}
      onKeyDown={(event) => { if (event.key === "ArrowLeft") move(-1); if (event.key === "ArrowRight") move(1); }}>
      {active !== null && <div className="gallery-viewer">
        <div className="viewer-toolbar"><p>{items[active].caption} <span>{active + 1} / {items.length}</span></p><button className="icon-button" onClick={() => setActive(null)} aria-label={labels.close}><X /></button></div>
        <div className="viewer-image-wrap"><button className="viewer-arrow" onClick={() => move(-1)} aria-label={labels.previous}><ChevronLeft /></button><img src={items[active].src} alt={items[active].caption} /><button className="viewer-arrow" onClick={() => move(1)} aria-label={labels.next}><ChevronRight /></button></div>
      </div>}
    </dialog>
  </>;
}
