import { useEffect, useState } from "react";
import { AddTorrentForm } from "../AddTorrentForm";
import './styles/AddTorrentPage.css'
import type { TorrentSource } from "../../models/TorrentSource";
import { QBittorrentClient } from "../../api/QBittorrentClient";
import { useFavoriteLocations } from "../../hooks/useFavoriteLocations";
import { useServers } from "../../hooks/useServers";
import { useTheme } from "../../hooks/useTheme";
import type { AddTorrentMode } from "../../models/AddTorrentMode";
import { AddServerForm } from "../settings/AddServerForm";
import { useLanguage } from "../../hooks/useLanguage"
import { t } from "../../i18n/i18n"
import { isTorrentLink } from "../../helpers/torrentLinkHelper"

function getInitialSource(): TorrentSource | null {
    const params = new URLSearchParams(window.location.search)
    const source = params.get('source') ?? params.get('magnet')

    if (!source || !isTorrentLink(source)) {
        return null
    }

    return {
        type: 'magnet',
        value: source
    }
}

export function AddTorrentPage() {
    const {
        servers,
        createServer,
        activeServer
    } = useServers()

    const {
        locations,
        addLocation
    } = useFavoriteLocations()

    const {
        resolvedTheme
    } = useTheme()

    const {
        resolvedLanguage
    } = useLanguage()

    useEffect(() => {
        document.title = t('add_torrent')
    }, [resolvedLanguage])

    const [source] = useState<TorrentSource | null>(getInitialSource)

    async function handleAdd(source: TorrentSource, downloadPath?: string) {
        if (!activeServer) {
            throw new Error(t('no_active_server'))
        }

        const client = new QBittorrentClient(activeServer)
        await client.addTorrent(source, downloadPath)
    }

    function handleClose() {
        if (window.history.length > 1) {
            window.history.back()
        } else {
            window.close()
        }
    }

    let openMode: AddTorrentMode = 'file'
    let magnet: string | null = null

    if (source && source.type === 'magnet') {
        openMode = 'magnet'
        magnet = source.value
    }

    return (
        <main className={`app scrollable theme-${resolvedTheme} add-torrent-page`}>
            <div className="add-torrent-page-content">
                {activeServer && (
                    <AddTorrentForm
                        openMode={openMode}
                        openMagnet={magnet}
                        locations={locations}
                        servers={servers}
                        activeServer={activeServer}
                        showServerSelector={true}
                        onCreateLocation={addLocation}
                        onClose={handleClose}
                        onAdd={handleAdd}
                    />
                )}

                {!activeServer && (
                    <AddServerForm
                        onAdd={createServer}
                        onCancel={handleClose}
                        onClose={handleClose}
                    />
                )}
            </div>
        </main>
    )
}
