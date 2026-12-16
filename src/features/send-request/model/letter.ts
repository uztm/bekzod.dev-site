import type { RequestCopy } from '../i18n/copy'

export interface RequestFields {
  readonly name: string
  readonly reach: string
  readonly topic: string
  readonly message: string
}

export interface Letter {
  readonly subject: string
  readonly body: string
}

/** Turns the filled form into a letter in the language the visitor reads. */
export function composeLetter(fields: RequestFields, copy: RequestCopy): Letter {
  return {
    subject: `${copy.subject}: ${fields.topic}`,
    body: [
      `${copy.name}: ${fields.name}`,
      `${copy.reach}: ${fields.reach}`,
      `${copy.topic} ${fields.topic}`,
      '',
      fields.message,
    ].join('\n'),
  }
}

export const mailtoHref = (address: string, { subject, body }: Letter): string =>
  `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
