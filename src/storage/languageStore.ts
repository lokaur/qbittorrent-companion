import { browserApi } from "../api/browserApi"
import type { Language } from "../models/Language"

const LANGUAGE_KEY = 'language'

const supportedLanguages: Language[] = [
    'system',
    'en',
    'ru',
    'es',
    'hi',
    'ro',
    'fi',
    'pt',
    'de'
]

export async function getLanguage(): Promise<Language> {
    const result = await browserApi.storage.local.get(LANGUAGE_KEY)
    const stored = result[LANGUAGE_KEY] as Language | undefined

    // A value left over from an older version (for example a language that
    // was dropped) is ignored instead of breaking every translation.
    return supportedLanguages.includes(stored ?? 'system') ? stored! : 'system'
}

export async function setLanguage(language: Language): Promise<void> {
    await browserApi.storage.local.set({
        [LANGUAGE_KEY]: language
    })
}
