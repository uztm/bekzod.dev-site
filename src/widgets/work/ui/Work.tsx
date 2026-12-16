import { useProjects } from '@/entities/project'
import { SECTION_ID } from '@/shared/config'
import { useCopy } from '@/shared/i18n'
import { classNames } from '@/shared/lib/class-names'
import { workTitle } from '../i18n/copy'
import { useActiveRow } from '../lib/use-active-row'
import styles from './Work.module.css'

export function Work() {
  const title = useCopy(workTitle)
  const projects = useProjects()
  const { refs, activeRow, goToRow } = useActiveRow()

  return (
    <section className={styles.work} id={SECTION_ID.work} ref={refs.section}>
      <div className={styles.pin} ref={refs.pin}>
        <div className={styles.side} ref={refs.side}>
          <h2>{title}</h2>
          <ul className={styles.list} ref={refs.list}>
            {projects.map(({ id, name, type, year, role, dates }, index) => (
              <li key={id} className={index === activeRow ? styles.active : undefined}>
                <button type="button" aria-pressed={index === activeRow} onClick={() => goToRow(index)}>
                  <span className={styles.name}>
                    {name} <span className={styles.type}>({type})</span>
                  </span>
                  <span className={styles.year} aria-hidden="true">
                    {year}
                  </span>
                  <span className={styles.role}>
                    {role}, <span>{dates}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.stage} ref={refs.stage}>
          <div className={styles.images}>
            {projects.map(({ id, image, alt }, index) => (
              <img
                key={id}
                className={classNames(
                  styles.image,
                  id === 'finnova' && styles.imageFinnova,
                  index === activeRow && styles.shown,
                )}
                src={image}
                alt={alt}
              />
            ))}
          </div>
          <div className={styles.details}>
            {projects.map(({ id, text, href, linkLabel }, index) => (
              <div key={id} className={classNames(styles.detail, index === activeRow && styles.shown)}>
                <p>{text}</p>
                {href && (
                  <a href={href} target="_blank" rel="noreferrer">
                    {linkLabel}
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
