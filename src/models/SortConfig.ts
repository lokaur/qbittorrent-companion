export type SortColumn =
    | 'name'
    | 'size'
    | 'progress'
    | 'download'
    | 'upload'
    | 'added'

export interface SortConfig {
    column: SortColumn
    direction: 'asc' | 'desc'
}
