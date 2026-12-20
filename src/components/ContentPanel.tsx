import { Globe, Type, Wifi, Mail, Contact, Wallet } from 'lucide-react';
import type { ContentFields, ContentMode } from '../types/qr';
import { useScrollPeek } from '../hooks/useScrollPeek';

interface ContentPanelProps {
  mode: ContentMode;
  fields: ContentFields;
  onModeChange: (mode: ContentMode) => void;
  onFieldsChange: (patch: Partial<ContentFields>) => void;
}

const MODES: { id: ContentMode; label: string; icon: typeof Globe }[] = [
  { id: 'url', label: 'Link', icon: Globe },
  { id: 'text', label: 'Text', icon: Type },
  { id: 'wifi', label: 'Wi-Fi', icon: Wifi },
  { id: 'email', label: 'Email', icon: Mail },
  { id: 'vcard', label: 'Contact', icon: Contact },
  { id: 'wallet', label: 'Wallet', icon: Wallet },
];

export function ContentPanel({
  mode,
  fields,
  onModeChange,
  onFieldsChange,
}: ContentPanelProps) {
  const { barRef, peeking } = useScrollPeek();

  return (
    <section className="card" id="builder">
      <div className="card__header">
        <h2 className="card__title">1. Content</h2>
        <span className="card__meta">Updates live as you type</span>
      </div>

      <div
        ref={barRef}
        className={`pill-bar ${peeking ? 'pill-bar--peeking' : ''}`}
        role="tablist"
        aria-label="QR content type"
      >
        <div className="pill-bar__track">
          {MODES.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={mode === id}
              className={`pill-tab ${mode === id ? 'pill-tab--active' : ''}`}
              onClick={() => onModeChange(id)}
            >
              <Icon size={15} />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {mode === 'url' && (
        <div className="field-grid">
          <label className="field field--full">
            <span className="field__label">
              Website or deep link
              <span className="field__hint">URL</span>
            </span>
            <input
              type="url"
              className="input"
              placeholder="https://your.app"
              value={fields.url}
              onChange={(e) => onFieldsChange({ url: e.target.value })}
            />
          </label>
        </div>
      )}

      {mode === 'text' && (
        <div className="field-grid">
          <label className="field field--full">
            <span className="field__label">
              Plain text message
              <span className="field__hint">{fields.text.length} chars</span>
            </span>
            <textarea
              className="textarea"
              placeholder="Write any note, promo code, or message..."
              value={fields.text}
              onChange={(e) => onFieldsChange({ text: e.target.value })}
            />
          </label>
        </div>
      )}

      {mode === 'wifi' && (
        <div className="field-grid">
          <label className="field">
            <span className="field__label">Network name (SSID)</span>
            <input
              type="text"
              className="input"
              placeholder="HearthCafe"
              value={fields.wifiSsid}
              onChange={(e) => onFieldsChange({ wifiSsid: e.target.value })}
            />
          </label>

          <label className="field">
            <span className="field__label">Security</span>
            <select
              className="select"
              value={fields.wifiEncryption}
              onChange={(e) =>
                onFieldsChange({
                  wifiEncryption: e.target.value as ContentFields['wifiEncryption'],
                })
              }
            >
              <option value="WPA">WPA / WPA2 / WPA3</option>
              <option value="WEP">WEP</option>
              <option value="nopass">Open (No password)</option>
            </select>
          </label>

          {fields.wifiEncryption !== 'nopass' && (
            <label className="field field--full">
              <span className="field__label">Password</span>
              <input
                type="text"
                className="input"
                placeholder="Enter Wi-Fi password"
                value={fields.wifiPassword}
                onChange={(e) => onFieldsChange({ wifiPassword: e.target.value })}
              />
            </label>
          )}

          <div
            className="toggle-row toggle-row--clickable field--full"
            onClick={() => onFieldsChange({ wifiHidden: !fields.wifiHidden })}
          >
            <div>
              <div className="toggle-row__title">Hidden network</div>
              <div className="toggle-row__desc">Include hidden SSID flag for private routers</div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={fields.wifiHidden}
              className={`switch ${fields.wifiHidden ? 'switch--on' : ''}`}
              onClick={(e) => {
                e.stopPropagation();
                onFieldsChange({ wifiHidden: !fields.wifiHidden });
              }}
            >
              <span className="switch__thumb" />
            </button>
          </div>
        </div>
      )}

      {mode === 'email' && (
        <div className="field-grid">
          <label className="field">
            <span className="field__label">Recipient email</span>
            <input
              type="email"
              className="input"
              placeholder="hello@your.app"
              value={fields.emailTo}
              onChange={(e) => onFieldsChange({ emailTo: e.target.value })}
            />
          </label>

          <label className="field">
            <span className="field__label">Subject</span>
            <input
              type="text"
              className="input"
              placeholder="Hey there!"
              value={fields.emailSubject}
              onChange={(e) => onFieldsChange({ emailSubject: e.target.value })}
            />
          </label>

          <label className="field field--full">
            <span className="field__label">Message body (optional)</span>
            <textarea
              className="textarea"
              placeholder="Pre-filled email body..."
              value={fields.emailBody}
              onChange={(e) => onFieldsChange({ emailBody: e.target.value })}
            />
          </label>
        </div>
      )}

      {mode === 'vcard' && (
        <div className="field-grid">
          <label className="field">
            <span className="field__label">First name</span>
            <input
              type="text"
              className="input"
              placeholder="Alex"
              value={fields.vcardFirstName}
              onChange={(e) => onFieldsChange({ vcardFirstName: e.target.value })}
            />
          </label>

          <label className="field">
            <span className="field__label">Last name</span>
            <input
              type="text"
              className="input"
              placeholder="Rivera"
              value={fields.vcardLastName}
              onChange={(e) => onFieldsChange({ vcardLastName: e.target.value })}
            />
          </label>

          <label className="field">
            <span className="field__label">Phone</span>
            <input
              type="tel"
              className="input"
              placeholder="+1 555 019 2834"
              value={fields.vcardPhone}
              onChange={(e) => onFieldsChange({ vcardPhone: e.target.value })}
            />
          </label>

          <label className="field">
            <span className="field__label">Email</span>
            <input
              type="email"
              className="input"
              placeholder="alex@your.app"
              value={fields.vcardEmail}
              onChange={(e) => onFieldsChange({ vcardEmail: e.target.value })}
            />
          </label>

          <label className="field">
            <span className="field__label">Organization</span>
            <input
              type="text"
              className="input"
              placeholder="Hearth Habit Lab"
              value={fields.vcardOrg}
              onChange={(e) => onFieldsChange({ vcardOrg: e.target.value })}
            />
          </label>

          <label className="field">
            <span className="field__label">Website</span>
            <input
              type="url"
              className="input"
              placeholder="https://your.app"
              value={fields.vcardWebsite}
              onChange={(e) => onFieldsChange({ vcardWebsite: e.target.value })}
            />
          </label>
        </div>
      )}

      {mode === 'wallet' && (
        <div className="field-grid">
          <label className="field">
            <span className="field__label">Network URI format</span>
            <select
              className="select"
              value={fields.walletChain}
              onChange={(e) =>
                onFieldsChange({
                  walletChain: e.target.value as ContentFields['walletChain'],
                })
              }
            >
              <option value="solana">Solana Pay (solana:)</option>
              <option value="ethereum">Ethereum (ethereum:)</option>
              <option value="raw">Raw Address Only</option>
            </select>
          </label>

          <label className="field">
            <span className="field__label">Label (optional)</span>
            <input
              type="text"
              className="input"
              placeholder="Coffee Tip"
              value={fields.walletLabel}
              onChange={(e) => onFieldsChange({ walletLabel: e.target.value })}
            />
          </label>

          <label className="field field--full">
            <span className="field__label">Public wallet address</span>
            <input
              type="text"
              className="input"
              placeholder="Enter Solana or EVM public address"
              value={fields.walletAddress}
              onChange={(e) => onFieldsChange({ walletAddress: e.target.value })}
            />
          </label>
        </div>
      )}
    </section>
  );
}
