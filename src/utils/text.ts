/** Funções puras de formatação de texto, usadas pelas ferramentas. */

/** Conta caracteres como o Instagram conta (emoji = 1). */
export const countCharacters = (text: string) => [...text].length

/** "São Paulo" -> "saopaulo" (formato de hashtag). */
export const toHashtag = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-zA-Z0-9]/g, '')
    .toLowerCase()

/** "2026-12-12" -> "Sábado, 12 de dezembro" */
export function longDate(iso: string) {
  if (!iso) return ''
  const text = new Date(`${iso}T12:00:00`).toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
  return text.charAt(0).toUpperCase() + text.slice(1)
}

/** "20:00" -> "20h"  |  "19:30" -> "19h30" */
export const friendlyTime = (time: string) => (time ? time.replace(':00', 'h').replace(':', 'h') : '')

/** Junta linhas ignorando as vazias (false/null/undefined); '' vira linha em branco. */
/** Valores aceitos numa lista de linhas/classes: falsos são ignorados. */
type Optional = string | false | null | undefined

export const joinLines = (lines: Optional[]) =>
  lines
    .filter((line) => line !== false && line != null)
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()

/** Mostra *negrito* como o WhatsApp, escapando HTML para evitar injeção. */
export const formatAsWhatsApp = (text: string) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\*([^*\n]+)\*/g, '<strong>$1</strong>')

/** Abre o WhatsApp com o texto já escrito; a pessoa escolhe para quem enviar. */
export const whatsAppLink = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`

/** Junta classes CSS ignorando as vazias: cx('a', ativo && 'b') */
export const cx = (...classes: Optional[]) => classes.filter(Boolean).join(' ')
