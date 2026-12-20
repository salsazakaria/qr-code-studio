import type { ContentFields, ContentMode } from '../types/qr';

function escapeWifi(val: string): string {
  return val.replace(/([\\;,:"])/g, '\\$1');
}

export function buildQRPayload(mode: ContentMode, fields: ContentFields): string {
  switch (mode) {
    case 'url': {
      const trimmed = fields.url.trim();
      return trimmed || 'https://hearth.app';
    }

    case 'text': {
      return fields.text.trim() || 'Crafted with Hearth QR Studio';
    }

    case 'wifi': {
      const ssid = escapeWifi(fields.wifiSsid.trim() || 'HearthGuest');
      const pass = fields.wifiEncryption === 'nopass' ? '' : escapeWifi(fields.wifiPassword);
      const hidden = fields.wifiHidden ? 'H:true;' : '';
      return `WIFI:T:${fields.wifiEncryption};S:${ssid};P:${pass};${hidden};`;
    }

    case 'email': {
      const to = fields.emailTo.trim() || 'hello@hearth.app';
      const params = new URLSearchParams();
      if (fields.emailSubject.trim()) params.set('subject', fields.emailSubject.trim());
      if (fields.emailBody.trim()) params.set('body', fields.emailBody.trim());
      const query = params.toString();
      return query ? `mailto:${to}?${query}` : `mailto:${to}`;
    }

    case 'vcard': {
      const first = fields.vcardFirstName.trim();
      const last = fields.vcardLastName.trim();
      const fullName = [first, last].filter(Boolean).join(' ') || 'Alex Rivera';
      const lines = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        `N:${last};${first};;;`,
        `FN:${fullName}`,
      ];
      if (fields.vcardOrg.trim()) lines.push(`ORG:${fields.vcardOrg.trim()}`);
      if (fields.vcardPhone.trim()) lines.push(`TEL;TYPE=CELL:${fields.vcardPhone.trim()}`);
      if (fields.vcardEmail.trim()) lines.push(`EMAIL:${fields.vcardEmail.trim()}`);
      if (fields.vcardWebsite.trim()) lines.push(`URL:${fields.vcardWebsite.trim()}`);
      lines.push('END:VCARD');
      return lines.join('\n');
    }

    case 'wallet': {
      const addr = fields.walletAddress.trim() || '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU';
      if (fields.walletChain === 'solana') {
        const label = fields.walletLabel.trim();
        return label ? `solana:${addr}?label=${encodeURIComponent(label)}` : `solana:${addr}`;
      }
      if (fields.walletChain === 'ethereum') {
        return `ethereum:${addr}`;
      }
      return addr;
    }
  }
}

export function getReadableLabel(mode: ContentMode, fields: ContentFields): string {
  switch (mode) {
    case 'url':
      return fields.url.trim().replace(/^https?:\/\//, '').slice(0, 32) || 'hearth.app';
    case 'text':
      return fields.text.trim().slice(0, 32) || 'Plain Text';
    case 'wifi':
      return `Wi-Fi · ${fields.wifiSsid.trim() || 'HearthGuest'}`;
    case 'email':
      return fields.emailTo.trim() || 'Email';
    case 'vcard': {
      const name = [fields.vcardFirstName, fields.vcardLastName].filter(Boolean).join(' ').trim();
      return name || 'Contact Card';
    }
    case 'wallet': {
      const addr = fields.walletAddress.trim() || '7xKX...gAsU';
      const short = addr.length > 14 ? `${addr.slice(0, 6)}...${addr.slice(-4)}` : addr;
      return fields.walletLabel.trim() || `${fields.walletChain.toUpperCase()} · ${short}`;
    }
  }
}
