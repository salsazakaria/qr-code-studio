import { Trash2, Bookmark } from 'lucide-react';
import type { SavedQRItem } from '../types/qr';

interface SavedHistoryProps {
  items: SavedQRItem[];
  onLoad: (item: SavedQRItem) => void;
  onDelete: (id: string) => void;
  onClearAll: () => void;
}

export function SavedHistory({
  items,
  onLoad,
  onDelete,
  onClearAll,
}: SavedHistoryProps) {
  return (
    <section className="saved-section" id="saved">
      <div className="card">
        <div className="card__header">
          <h2 className="card__title">
            <Bookmark size={18} />
            <span>Saved in this browser</span>
          </h2>
          {items.length > 0 && (
            <button type="button" className="btn-subtle" onClick={onClearAll}>
              Clear all
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <p className="card__meta" style={{ margin: 0, fontSize: 14 }}>
            No saved QR codes yet. Click the bookmark button on the preview card to save your favorite styles locally.
          </p>
        ) : (
          <div className="saved-grid">
            {items.map((item) => (
              <div key={item.id} className="saved-card">
                <div className="saved-card__top">
                  <span className="saved-card__mode">{item.mode}</span>
                  <div className="preset-swatches">
                    <span
                      className="preset-swatch"
                      style={{ backgroundColor: item.style.fgColor }}
                    />
                    <span
                      className="preset-swatch"
                      style={{
                        backgroundColor: item.style.customCornerColor
                          ? item.style.cornerColor
                          : item.style.fgColor,
                      }}
                    />
                    <span
                      className="preset-swatch"
                      style={{
                        backgroundColor: item.style.transparentBg
                          ? '#E9E8EA'
                          : item.style.bgColor,
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="saved-card__title" title={item.label}>
                    {item.label}
                  </div>
                  <div className="saved-card__payload" title={item.payload}>
                    {item.payload}
                  </div>
                </div>

                <div className="saved-card__footer">
                  <button
                    type="button"
                    className="saved-btn-load"
                    onClick={() => onLoad(item)}
                  >
                    Load design
                  </button>
                  <button
                    type="button"
                    className="saved-btn-del"
                    onClick={() => onDelete(item.id)}
                    aria-label={`Delete ${item.label}`}
                    title="Delete"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
