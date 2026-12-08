/** Kolom kustom untuk admin Keystatic. */
import { TextArea, TextField } from '@keystar/ui/text-field';
import type { BasicFormField } from '@keystatic/core';

const WIB = 7 * 60 * 60 * 1000;

/** Waktu apa pun -> "YYYY-MM-DDTHH:mm" dalam WIB. */
const keWib = (d: Date) => new Date(d.getTime() + WIB).toISOString().slice(0, 16);

function bacaTanggal(value: unknown): string {
  if (value === undefined || value === null || value === '') return '';
  if (value instanceof Date) return keWib(value);
  const teks = String(value);
  // tanpa zona waktu dianggap WIB
  const lengkap = /(Z|[+-]\d{2}:?\d{2})$/.test(teks) ? teks : `${teks.length === 10 ? `${teks}T00:00` : teks}+07:00`;
  const d = new Date(lengkap);
  return Number.isNaN(d.getTime()) ? '' : keWib(d);
}

/** Tanggal & jam terbit dalam WIB. Disimpan sebagai 2026-12-05T10:00:00+07:00. */
export function tanggalWib({ label }: { label: string }): BasicFormField<string> {
  const pesan = `${label} wajib diisi`;
  return {
    kind: 'form',
    label,
    Input({ value, onChange, autoFocus, forceValidation }) {
      return (
        <label style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14, fontWeight: 500 }}>
          {label} (WIB)
          <input
            type="datetime-local"
            value={value}
            autoFocus={autoFocus}
            onChange={(e) => onChange(e.currentTarget.value)}
            style={{ font: 'inherit', fontWeight: 400, padding: '6px 10px', maxWidth: 260, borderRadius: 6, border: '1px solid #8886', background: 'transparent', color: 'inherit' }}
          />
          {forceValidation && !value && <span style={{ color: '#c0392b', fontWeight: 400 }}>{pesan}</span>}
        </label>
      );
    },
    defaultValue: () => keWib(new Date()),
    parse: bacaTanggal,
    serialize: (value) => ({ value: value ? `${value}:00+07:00` : undefined }),
    validate(value) {
      if (!value) throw new Error(pesan);
      return value;
    },
    reader: { parse: bacaTanggal },
  };
}

const keTeks = (value: unknown) => (typeof value === 'string' ? value : '');

/** Teks opsional dengan penghitung karakter. Lewat batas hanya diperingatkan, tetap bisa disimpan. */
export function teksBerbatas({ label, batas, description, multiline = false }: {
  label: string;
  batas: number;
  description: string;
  multiline?: boolean;
}): BasicFormField<string> {
  return {
    kind: 'form',
    label,
    Input({ value, onChange, autoFocus }) {
      const Kotak = multiline ? TextArea : TextField;
      const lewat = value.length > batas;
      return (
        <Kotak
          label={label}
          value={value}
          onChange={onChange}
          autoFocus={autoFocus}
          description={`${value.length}/${batas} karakter. ${description}`}
          errorMessage={lewat ? `Peringatan: ${value.length} karakter, lebih dari ${batas}. Bisa terpotong di hasil pencarian.` : undefined}
        />
      );
    },
    defaultValue: () => '',
    parse: keTeks,
    serialize: (value) => ({ value: value || undefined }),
    validate: (value) => value,
    reader: { parse: keTeks },
  };
}
