/** localStorage keys for follows, unread markers, and the frozen visit cutoff. */

import { REDIS_PREFIX } from '@/lib/project'

export const FOLLOW_STORAGE_KEY = `${REDIS_PREFIX}follows`
export const READ_STORAGE_KEY = `${REDIS_PREFIX}read-ids`
export const LAST_VISIT_STORAGE_KEY = `${REDIS_PREFIX}last-visit`
export const SESSION_CUTOFF_KEY = `${REDIS_PREFIX}session-cutoff`
export const MUTE_STORAGE_KEY = `${REDIS_PREFIX}muted`
