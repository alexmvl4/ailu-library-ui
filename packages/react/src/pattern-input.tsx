import * as React from 'react';
import { CustomFormatInput, type CustomFormatInputProps } from './custom-format-input';

export interface PatternInputProps
  extends Omit<CustomFormatInputProps, 'format' | 'parse'> {
  /**
   * Máscara donde `#` es un dígito y `A` una letra. El resto son literales
   * que se insertan solos: `(##) ####-####`, `A#A #A#`.
   */
  pattern: string;
}

const isDigit = (c: string) => /\d/.test(c);
const isLetter = (c: string) => /[a-zA-Z]/.test(c);

/** Aplica la máscara sobre el valor crudo, insertando los literales. */
export function applyPattern(raw: string, pattern: string): string {
  let out = '';
  let i = 0;
  for (const token of pattern) {
    if (i >= raw.length) break;
    if (token === '#') {
      if (!isDigit(raw[i] as string)) return out;
      out += raw[i++];
    } else if (token === 'A') {
      if (!isLetter(raw[i] as string)) return out;
      out += raw[i++];
    } else {
      out += token;
    }
  }
  return out;
}

/**
 * Campo con máscara de formato (teléfono, RFC, tarjeta).
 *
 * El valor crudo guarda solo los caracteres que el usuario aporta; los
 * literales de la máscara son presentación y nunca llegan al formulario.
 */
export const PatternInput = React.forwardRef<HTMLInputElement, PatternInputProps>(
  ({ pattern, ...props }, ref) => {
    const maxLength = [...pattern].filter((c) => c === '#' || c === 'A').length;

    const parse = React.useCallback(
      (input: string) => {
        let out = '';
        let slot = 0;
        for (const char of input) {
          while (slot < pattern.length && pattern[slot] !== '#' && pattern[slot] !== 'A') {
            slot++;
          }
          if (slot >= pattern.length) break;
          const token = pattern[slot];
          if ((token === '#' && isDigit(char)) || (token === 'A' && isLetter(char))) {
            out += char;
            slot++;
          }
        }
        return out.slice(0, maxLength);
      },
      [pattern, maxLength],
    );

    return (
      <CustomFormatInput
        ref={ref}
        format={(raw) => applyPattern(raw, pattern)}
        parse={parse}
        placeholder={props.placeholder ?? pattern}
        {...props}
      />
    );
  },
);
PatternInput.displayName = 'PatternInput';
