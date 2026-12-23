import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import type { ImageAsset } from '../data/portfolioData';

export type LightboxItem = {
  title: string;
  subtitle: string;
  image: ImageAsset;
};

type Props = {
  item: LightboxItem | null;
  onClose: () => void;
};

export function ImageLightbox({ item, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (item && !dialog.open) {
      dialog.showModal();
    } else if (!item && dialog.open) {
      dialog.close();
    }
  }, [item]);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) dialog.close();
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className="ps-dialog"
      style={{ maxWidth: 680 }}
      aria-labelledby="lightbox-title"
      onClose={onClose}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {item && (
        <>
          <div className="dialog-head">
            <div>
              <h2 id="lightbox-title" className="dialog-title">
                {item.title}
              </h2>
              <small style={{ color: '#ffd700', fontWeight: 800 }}>{item.subtitle}</small>
            </div>
            <form method="dialog">
              <button type="submit" className="dialog-close" aria-label="Close image preview">
                <X size={20} strokeWidth={2.8} />
              </button>
            </form>
          </div>
          <div className="dialog-body" style={{ textAlign: 'center', background: '#f6f6f3' }}>
            <img
              src={item.image.src}
              width={item.image.width}
              height={item.image.height}
              alt={item.title}
              style={{
                marginInline: 'auto',
                maxHeight: '72dvh',
                width: 'auto',
                objectFit: 'contain',
                borderRadius: 12,
              }}
            />
          </div>
        </>
      )}
    </dialog>
  );
}
