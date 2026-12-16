import { useCopy } from '@/shared/i18n'
import { projectCopy } from '../i18n/copy'
import { PROJECT_IDS } from './project-id'
import { PROJECTS } from './projects'

/** Every project in display order, in the visitor's language. */
export function useProjects() {
  const copy = useCopy(projectCopy)
  return PROJECT_IDS.map((id) => ({ id, ...PROJECTS[id], ...copy[id] }))
}
