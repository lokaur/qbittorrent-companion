import { browserApi } from "../api/browserApi"
import type { SortColumn, SortConfig } from "../models/SortConfig"

const SORT_KEY = 'torrentSort'

const DEFAULT_SORT: SortConfig = {
    column: 'name',
    direction: 'asc'
}

const VALID_COLUMNS: SortColumn[] = [
    'name',
    'size',
    'progress',
    'download',
    'upload',
    'added'
]

export async function getSort(): Promise<SortConfig> {
    const result = await browserApi.storage.local.get(SORT_KEY)
    const stored = result[SORT_KEY] as SortConfig | undefined

    if (
        !stored ||
        !VALID_COLUMNS.includes(stored.column) ||
        (stored.direction !== 'asc' && stored.direction !== 'desc')
    ) {
        return DEFAULT_SORT
    }

    return stored
}

export async function saveSort(sort: SortConfig): Promise<void> {
    await browserApi.storage.local.set({
        [SORT_KEY]: sort
    })
}
