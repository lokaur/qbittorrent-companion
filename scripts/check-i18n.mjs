import fs from 'node:fs'
import path from 'node:path'

const sourceRoot = 'src'
const reference = 'en'

/**
 * Reads a dictionary file into an ordered map of key -> value.
 * The dictionaries are plain object literals with one entry per key, so a
 * small scanner is enough and keeps the check free of toolchain dependencies.
 */
function parseDictionary(language) {
    const file = path.join(sourceRoot, 'i18n', `${language}.ts`)
    const source = fs.readFileSync(file, 'utf8')
    const dictionary = new Map()

    const keyPattern = /^    ([a-z0-9_]+): /gm
    let match = keyPattern.exec(source)

    while (match !== null) {
        const key = match[1]
        const valueStart = match.index + match[0].length
        const character = source[valueStart]

        if (character === '[') {
            let depth = 0
            let end = valueStart

            for (let i = valueStart; i < source.length; i++) {
                if (source[i] === '[') {
                    depth++
                } else if (source[i] === ']') {
                    depth--

                    if (depth === 0) {
                        end = i
                        break
                    }
                }
            }

            const literal = source.slice(valueStart, end + 1)
            dictionary.set(key, [...literal.matchAll(/(["'`])((?:[^\\]|\\.)*?)\1/g)].map(m => m[2]))
        } else {
            const nextKey = source.slice(valueStart).match(/\n    [a-z0-9_]+: /)
            const end = nextKey ? valueStart + nextKey.index : source.length
            dictionary.set(key, source.slice(valueStart, end).trim().replace(/,$/, ''))
        }

        match = keyPattern.exec(source)
    }

    return dictionary
}

function placeholders(value) {
    return [...new Set(
        (Array.isArray(value) ? value.join('\n') : String(value))
            .match(/\{(\w+)\}/g)
            ?.map(match => match.slice(1, -1)) ?? []
    )]
}

/** Collects every literal key the code asks for. */
function collectUsedKeys() {
    const keys = new Set()
    const prefixes = new Set()

    function walk(directory) {
        for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
            const full = path.join(directory, entry.name)

            if (entry.isDirectory()) {
                walk(full)
                continue
            }

            if (!/\.(ts|tsx)$/.test(entry.name)) {
                continue
            }

            const source = fs.readFileSync(full, 'utf8')

            for (const m of source.matchAll(/\b(?:t|translateKey|translate)\(\s*(?:[^,()]+,\s*)?(['"`])([^'"`]*)\1/g)) {
                const key = m[2]

                if (key.includes('$') || key.includes('{')) {
                    prefixes.add(key.split('$')[0])
                } else {
                    keys.add(key)
                }
            }

            for (const m of source.matchAll(/\bt\(\s*`([^$`]+)\$\{/g)) {
                prefixes.add(m[1])
            }
        }
    }

    walk(sourceRoot)

    return { keys, prefixes }
}

const languages = fs
    .readdirSync(path.join(sourceRoot, 'i18n'))
    .filter(name => name.endsWith('.ts'))
    .filter(name => fs.readFileSync(path.join(sourceRoot, 'i18n', name), 'utf8')
        .includes('export const '))
    .map(name => name.replace('.ts', ''))
    .sort()

const dictionaries = Object.fromEntries(
    languages.map(language => [language, parseDictionary(language)])
)

const referenceKeys = [...dictionaries[reference].keys()]
const used = collectUsedKeys()
const problems = []

for (const key of used.keys) {
    if (!dictionaries[reference].has(key)) {
        problems.push(`${reference}.ts is missing the key "${key}" used in the code`)
    }
}

for (const prefix of used.prefixes) {
    if (!referenceKeys.some(key => key.startsWith(prefix))) {
        problems.push(`no ${reference}.ts key starts with "${prefix}" (dynamic key in the code)`)
    }
}

for (const [key, value] of dictionaries[reference]) {
    if (Array.isArray(value) && value.length < 2) {
        problems.push(`${reference}.ts "${key}" plural array has fewer than 2 forms`)
    }
}

for (const language of languages) {
    if (language === reference) {
        continue
    }

    const dictionary = dictionaries[language]

    if (dictionary.size !== referenceKeys.length) {
        problems.push(
            `${language}.ts has ${dictionary.size} keys, ${reference}.ts has ${referenceKeys.length}`
        )
    }

    for (const key of referenceKeys) {
        if (!dictionary.has(key)) {
            problems.push(`${language}.ts is missing the key "${key}"`)
            continue
        }

        const referenceValue = dictionaries[reference].get(key)
        const actualValue = dictionary.get(key)
        const referenceIsArray = Array.isArray(referenceValue)
        const actualIsArray = Array.isArray(actualValue)

        if (referenceIsArray !== actualIsArray) {
            problems.push(
                `${language}.ts "${key}" is ${actualIsArray ? 'a plural array' : 'a plain string'}, ` +
                `${reference}.ts is ${referenceIsArray ? 'a plural array' : 'a plain string'}`
            )
            continue
        }

        if (referenceIsArray && actualValue.length < referenceValue.length) {
            problems.push(
                `${language}.ts "${key}" has ${actualValue.length} plural form(s), ` +
                `fewer than the ${referenceValue.length} in ${reference}.ts`
            )
        }

        const referencePlaceholders = placeholders(referenceValue)
        const actualPlaceholders = placeholders(actualValue)

        if (referencePlaceholders.join(',') !== actualPlaceholders.join(',')) {
            problems.push(
                `${language}.ts "${key}" placeholders {${actualPlaceholders.join(', ')}} ` +
                `differ from {${referencePlaceholders.join(', ')}}`
            )
        }
    }

    for (const key of dictionary.keys()) {
        if (!dictionaries[reference].has(key)) {
            problems.push(`${language}.ts has an extra key "${key}" that ${reference}.ts does not`)
        }
    }

    if (referenceKeys.join(',') !== [...dictionary.keys()].join(',')) {
        problems.push(`${language}.ts keys are in a different order than ${reference}.ts`)
    }
}

const storeLocales = {
    // Chrome only accepts locale codes it ships a UI for, so the store folder
    // for a language can differ from the interface dictionary name.
    pt: 'pt-BR'
}

const manifestFiles = [
    'src/manifests/chrome/manifest.json',
    'src/manifests/firefox/manifest.json'
]

for (const file of manifestFiles) {
    const manifest = JSON.parse(fs.readFileSync(file, 'utf8'))

    if (manifest.default_locale !== reference) {
        problems.push(`${file} must set "default_locale" to "${reference}"`)
    }

    if (manifest.description !== '__MSG_appDesc__') {
        problems.push(`${file} should use "description": "__MSG_appDesc__"`)
    }
}

for (const language of languages) {
    const locale = storeLocales[language] ?? language
    const file = path.join(sourceRoot, 'locales', locale, 'messages.json')

    if (!fs.existsSync(file)) {
        problems.push(`_locales is missing "${locale}" for the interface language "${language}"`)
        continue
    }

    let messages

    try {
        messages = JSON.parse(fs.readFileSync(file, 'utf8'))
    } catch (error) {
        problems.push(`${file} is not valid JSON: ${error.message}`)
        continue
    }

    for (const [key, value] of Object.entries(messages)) {
        if (typeof value?.message !== 'string' || value.message.trim() === '') {
            problems.push(`${file} "${key}" has no "message" string`)
        }
    }

    const description = messages.appDesc?.message ?? ''

    if (description.length > 132) {
        problems.push(
            `${file} appDesc is ${description.length} characters, ` +
            'the Chrome manifest description limit is 132'
        )
    }
}

console.log('key count per dictionary:')

for (const language of languages) {
    console.log(`  ${language}.ts: ${dictionaries[language].size} keys`)
}

if (problems.length === 0) {
    console.log(
        `i18n parity ok: ${languages.join(', ')} (${referenceKeys.length} keys, ` +
        `${used.keys.size} static keys used by the code)`
    )
    console.log(
        `store locales ok: ${languages.map(language => storeLocales[language] ?? language).join(', ')}`
    )
} else {
    console.error(`i18n parity failed with ${problems.length} problem(s):`)

    for (const problem of problems) {
        console.error(`  - ${problem}`)
    }

    process.exit(1)
}
