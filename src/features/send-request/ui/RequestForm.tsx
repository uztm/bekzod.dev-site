import { useState, type ComponentProps } from 'react'
import { CONTACT } from '@/shared/config'
import { useCopy } from '@/shared/i18n'
import { useCopied } from '@/shared/lib/use-copied'
import { Button } from '@/shared/ui/button'
import { requestCopy } from '../i18n/copy'
import { composeLetter, mailtoHref } from '../model/letter'
import styles from './RequestForm.module.css'

type SubmitHandler = NonNullable<ComponentProps<'form'>['onSubmit']>

const textOf = (data: FormData, field: string): string => {
  const value = data.get(field)
  return typeof value === 'string' ? value.trim() : ''
}

/** The site has no server: the request opens as a ready letter in the visitor's mail app. */
export function RequestForm() {
  const copy = useCopy(requestCopy)
  const [topicIndex, setTopicIndex] = useState(0)
  const [sentText, setSentText] = useState<string | null>(null)
  const clipboard = useCopied()

  const send: SubmitHandler = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const letter = composeLetter(
      {
        name: textOf(data, 'name'),
        reach: textOf(data, 'reach'),
        topic: copy.topics[topicIndex] ?? '',
        message: textOf(data, 'message'),
      },
      copy,
    )
    setSentText(letter.body)
    location.assign(mailtoHref(CONTACT.email, letter))
  }

  return (
    <form className={styles.request} onSubmit={send}>
      {/* Stays in the page while the result shows, so nothing typed is lost. */}
      <div className={styles.fields} hidden={sentText !== null}>
        <div className={styles.field}>
          <label htmlFor="request-name">{copy.name}</label>
          <input id="request-name" name="name" autoComplete="name" required />
        </div>
        <div className={styles.field}>
          <label htmlFor="request-reach">{copy.reach}</label>
          <input id="request-reach" name="reach" required aria-describedby="request-reach-hint" />
          <small id="request-reach-hint">{copy.reachHint}</small>
        </div>
        <div className={styles.field}>
          <span id="request-topic">{copy.topic}</span>
          <div className={styles.topics} role="group" aria-labelledby="request-topic">
            {copy.topics.map((topic, index) => (
              <button
                key={topic}
                type="button"
                aria-pressed={index === topicIndex}
                onClick={() => setTopicIndex(index)}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>
        <div className={styles.field}>
          <label htmlFor="request-message">{copy.message}</label>
          <textarea
            id="request-message"
            name="message"
            rows={4}
            required
            aria-describedby="request-message-hint"
          />
          <small id="request-message-hint">{copy.messageHint}</small>
        </div>
        <Button type="submit" className={styles.submit}>
          {copy.send}
        </Button>
      </div>

      <div className={styles.sent} role="status">
        {sentText !== null && (
          <>
            <h3>{copy.sentTitle}</h3>
            <p>{copy.sent}</p>
            <pre>{sentText}</pre>
            <div className={styles.actions}>
              <Button onClick={() => void clipboard.copy(sentText)}>
                {clipboard.copied === sentText ? copy.copiedText : copy.copyText}
              </Button>
              <Button variant="line" onClick={() => setSentText(null)}>
                {copy.again}
              </Button>
            </div>
          </>
        )}
      </div>
    </form>
  )
}
