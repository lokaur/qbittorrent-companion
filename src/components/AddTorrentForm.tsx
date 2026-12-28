import { useState } from "react"
import type { TorrentSource } from "../models/TorrentSource"
import { AiOutlineClose } from "react-icons/ai"
import type { FavoriteLocation } from "../models/FavoriteLocation"
import type { AddTorrentMode } from "../models/AddTorrentMode"
import { FcExpand } from "react-icons/fc"
import './styles/AddTorrentForm.css'
import { FiUpload } from "react-icons/fi"
import type { QBittorrentServer } from "../models/QBittorrentServer"
import { t } from "../i18n/i18n"
import { isTorrentLink } from "../helpers/torrentLinkHelper"

const CUSTOM_LOCATION = '__custom__'

interface AddTorrentProps {
    openMode: AddTorrentMode
    openMagnet?: string | null
    locations: FavoriteLocation[]
    servers: QBittorrentServer[]
    activeServer: QBittorrentServer | null
    showServerSelector: boolean
    onCreateLocation: (location: FavoriteLocation) => Promise<void>
    onClose: () => void
    onAdd: (
        source: TorrentSource,
        downloadPath?: string
    ) => Promise<void>
}

export function AddTorrentForm({
    openMode,
    openMagnet,
    locations,
    servers,
    activeServer,
    showServerSelector,
    onCreateLocation,
    onClose,
    onAdd }: AddTorrentProps) {
    const [mode, setMode] = useState<AddTorrentMode>(openMode)
    const [magnetLink, setMagnetLink] = useState(openMagnet ?? '')
    const [torrentFile, setTorrentFile] = useState<File | null>(null)
    const [serverId, setServerId] = useState(activeServer?.id ?? '')

    const [selectedLocationId, setSelectedLocationId] = useState('')
    const [customPath, setCustomPath] = useState('')
    const [saveAsFavorite, setSaveAsFavorite] = useState(false)
    const [favoriteName, setFavoriteName] = useState('')

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [dragOver, setDragOver] = useState(false)

    const favoriteLocations = locations.filter(location => location.serverId === serverId)
    const selectedLocation = favoriteLocations.find(
        location => location.id === selectedLocationId
    )

    const isCustomLocation = selectedLocationId === CUSTOM_LOCATION

    async function handleSaveAsFavorite(path: string) {
        if (!saveAsFavorite) {
            return
        }

        if (!activeServer) {
            throw new Error(t('server_not_selected'))
        }

        if (!favoriteName.trim()) {
            throw new Error(t('enter_location_name'))
        }

        const existingLocation = favoriteLocations.find(
            location => location.path === path)

        if (existingLocation) {
            return
        }

        await onCreateLocation({
            id: crypto.randomUUID(),
            name: favoriteName.trim(),
            path: path.trim(),
            serverId: activeServer.id
        })
    }


    async function handleSubmit(event: React.SubmitEvent) {
        event.preventDefault()

        if (!activeServer) {
            setError(t('server_not_selected'))
            return
        }

        try {
            setLoading(true)
            setError(null)

            let torrentSource: TorrentSource

            if (mode === 'magnet') {
                const link = magnetLink.trim()

                if (!isTorrentLink(link)) {
                    throw new Error(t('enter_torrent_link'))
                }

                torrentSource = {
                    type: 'magnet',
                    value: link
                }
            } else {
                if (!torrentFile) {
                    throw new Error(t('select_torrent_file'))
                }

                torrentSource = {
                    type: 'file',
                    file: torrentFile
                }
            }

            let downloadPath: string | undefined

            if (isCustomLocation) {
                const path = customPath.trim()

                if (!path) {
                    throw new Error(t('enter_download_path'))
                }

                downloadPath = path
                await handleSaveAsFavorite(downloadPath)
            } else if (selectedLocation) {
                downloadPath = selectedLocation.path
            }

            await onAdd(
                torrentSource,
                downloadPath
            )
            onClose()
        } catch (e) {
            setError(
                e instanceof Error
                    ? e.message
                    : t('failed_to_add_torrent'))
            console.error(e)
        } finally {
            setLoading(false)
        }
    }

    function handleFileChange(event: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) {
        const file = event.target.files?.[0] ?? null
        setTorrentFile(file)
        setError(null)
    }

    function handleDragOver(event: React.DragEvent) {
        event.preventDefault()
        setDragOver(true)
    }

    function handleDragLeave() {
        setDragOver(false)
    }

    function handleDrop(event: React.DragEvent) {
        event.preventDefault()
        setDragOver(false)
        setError(null)

        const file = event.dataTransfer.files?.[0]

        if (file && file.name.toLowerCase().endsWith('.torrent')) {
            setTorrentFile(file)
            setMode('file')
            return
        }

        const droppedText = (
            event.dataTransfer.getData('text/plain') ||
            event.dataTransfer.getData('text')
        ).trim()

        if (isTorrentLink(droppedText)) {
            setMagnetLink(droppedText)
            setMode('magnet')
            return
        }

        setError(t('unsupported_torrent_drop'))
    }

    return (
        <form
            className={`add-torrent-form ${dragOver ? 'add-torrent-form-drag-over' : ''}`}
            onSubmit={handleSubmit}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            <div className="add-torrent-header">
                <div>
                    <h2>{t('add_torrent')}</h2>

                    <span>{t('add_torrent_subtitle')}</span>
                </div>

                <button
                    type="button"
                    className="icon-button"
                    onClick={onClose}
                >
                    <AiOutlineClose size={16} />
                </button>
            </div>

            <div className="form-content">
                {showServerSelector && servers.length > 0 && (
                    <label className="form-field">
                        <span>{t('server')}</span>

                        <div className="select-wrapper">
                            <select
                                value={serverId}
                                onChange={event =>
                                    setServerId(event.target.value)
                                }
                            >
                                {servers.map(server => (
                                    <option
                                        key={server.id}
                                        value={server.id}
                                    >
                                        {server.name}
                                    </option>
                                ))}
                            </select>

                            <span className="select-arrow">
                                <FcExpand />
                            </span>
                        </div>
                    </label>
                )}

                <div className="add-torrent-tabs">
                    <button
                        type="button"
                        className={
                            mode === 'magnet'
                                ? 'add-torrent-tab active'
                                : 'add-torrent-tab'
                        }
                        onClick={() => {
                            setError(null)
                            setMode('magnet')
                        }}
                    >
                        {t('magnet_link')}
                    </button>

                    <button
                        type="button"
                        className={
                            mode === 'file'
                                ? 'add-torrent-tab active'
                                : 'add-torrent-tab'
                        }
                        onClick={() => {
                            setError(null)
                            setMode('file')
                        }}
                    >
                        {t('torrent_file')}
                    </button>
                </div>

                {mode === 'magnet' && (
                    <label className="form-field">
                        <span>{t('magnet_link')}</span>

                        <textarea
                            id="magnet"
                            value={magnetLink}
                            onChange={event => {
                                setMagnetLink(event.target.value)
                                setError(null)
                            }}
                            placeholder={t('magnet_placeholder')}
                        />
                    </label>
                )}

                {mode === 'file' && (
                    <label className="torrent-file-picker">
                        <input
                            type="file"
                            accept=".torrent"
                            onChange={handleFileChange}
                        />

                        <FiUpload size={24} />

                        <span>
                            {torrentFile
                                ? torrentFile.name
                                : t('choose_torrent_file')}
                        </span>
                    </label>
                )}

                <div className="form-field">
                    <span>{t('download_location')}</span>

                    <div className="select-wrapper">
                        <select
                            key={selectedLocationId}
                            value={selectedLocationId}
                            onChange={event => {
                                setSelectedLocationId(event.target.value)
                                setError(null)
                            }}
                        >
                            <option value="">
                                {t('default_location')}
                            </option>

                            {favoriteLocations.map(location => (
                                <option
                                    key={location.id}
                                    value={location.id}
                                >
                                    {location.name} — {location.path}
                                </option>
                            ))}

                            <option value={CUSTOM_LOCATION}>
                                {t('custom_path')}
                            </option>
                        </select>

                        <span className="select-arrow">
                            <FcExpand />
                        </span>
                    </div>
                </div>

                {isCustomLocation && (
                    <div className="form-field">
                        <span>{t('custom_path_label')}</span>

                        <input
                            value={customPath}
                            onChange={event => setCustomPath(event.target.value)}
                            placeholder={t('custom_path_placeholder')}
                            autoFocus
                        />
                    </div>
                )}

                {isCustomLocation && (
                    <div className="checkbox-field">
                        <label htmlFor="save-favorite">
                            {t('save_as_favorite')}
                        </label>

                        <input
                            id="save-favorite"
                            type="checkbox"
                            checked={saveAsFavorite}
                            onChange={event =>
                                setSaveAsFavorite(event.target.checked)
                            }
                        />
                    </div>
                )}

                {isCustomLocation && saveAsFavorite && (
                    <div className="form-field">
                        <span>{t('location_name')}</span>

                        <input
                            value={favoriteName}
                            onChange={event =>
                                setFavoriteName(event.target.value)
                            }
                            placeholder={t('location_name_placeholder')}
                        />
                    </div>
                )}

                {error && (
                    <div
                        className="form-error"
                        role="alert"
                    >
                        <span className="form-error-icon">
                            !
                        </span>

                        <span className="form-error-message">
                            {error}
                        </span>
                    </div>
                )}
            </div>

            <div className="form-actions">
                <button
                    type="button"
                    className="secondary-button"
                    onClick={onClose}
                    disabled={loading}
                >
                    {t('cancel')}
                </button>

                <button
                    type="submit"
                    className="primary-button"
                    disabled={
                        loading
                    }
                >
                    {loading
                        ? t('adding_torrent')
                        : t('add_torrent')}
                </button>
            </div>
        </form>
    )
}

