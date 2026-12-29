#!/usr/bin/env node
// Prints the Chrome extension ID that Chrome derives from the manifest `key`.
//
// Chrome computes an extension ID as the first 16 bytes of the SHA-256 hash of
// the decoded public key, with every hex digit mapped to the letters 'a'-'p'.
// Pinning a `key` in the manifest makes that ID stable for unpacked installs,
// self-hosted builds and store releases, which is required because Chrome only
// accepts absolute `chrome-extension://<id>/...` protocol handler URLs.
//
// Usage:
//   node scripts/chrome-extension-id.mjs                       # print key + id
//   node scripts/chrome-extension-id.mjs --write               # generate a key and
//                                                              # write key + handler URL
//   node scripts/chrome-extension-id.mjs --write --key "<pem>" # pin a specific key
//                                                              # (e.g. the public key of
//                                                              # the published store item)
//   node scripts/chrome-extension-id.mjs --expected-id <id>    # assert the current
//                                                              # key gives that id

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

const MANIFEST_PATH = path.join(
  import.meta.dirname,
  '..',
  'src',
  'manifests',
  'chrome',
  'manifest.json',
);

const PROTOCOL = 'magnet';
const HANDLER_PAGE = 'add-torrent.html';

function parseArgs(argv) {
  const args = { write: false, key: null, expectedId: null };

  for (let i = 0; i < argv.length; i++) {
    const argument = argv[i];

    if (argument === '--write') {
      args.write = true;
      continue;
    }

    const [flag, value] = argument.includes('=')
      ? [argument.slice(0, argument.indexOf('=')), argument.slice(argument.indexOf('=') + 1)]
      : [argument, null];

    if (flag === '--key') {
      args.key = value ?? argv[++i] ?? null;
    } else if (flag === '--expected-id') {
      args.expectedId = value ?? argv[++i] ?? null;
    }
  }

  return args;
}

/**
 * Accepts either the bare base64 key Chrome shows in the dashboard or a PEM
 * public key, and normalizes it to the single-line base64 the manifest wants.
 */
function normalizeKey(key) {
  const withoutPem = String(key)
    .replace(/-----BEGIN [A-Z ]+KEY-----|-----END [A-Z ]+KEY-----/g, '')
    .replace(/\s+/g, '');

  if (!/^[A-Za-z0-9+/=]+$/.test(withoutPem)) {
    throw new Error('the key is not base64');
  }

  // Fail early on a truncated or pasted-wrong key instead of pinning a key that
  // Chrome would reject when loading the manifest.
  const der = Buffer.from(withoutPem, 'base64');
  crypto.createPublicKey({ key: der, format: 'der', type: 'spki' });

  return withoutPem;
}

function deriveId(publicKeyBase64) {
  const der = Buffer.from(publicKeyBase64, 'base64');
  const hash = crypto.createHash('sha256').update(der).digest('hex').slice(0, 32);
  return hash.replace(/[0-9a-f]/g, (digit) =>
    String.fromCharCode('a'.charCodeAt(0) + Number.parseInt(digit, 16)),
  );
}

function generateKey() {
  const { publicKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
  return publicKey.export({ type: 'spki', format: 'pem' })
    .replace(/-----BEGIN PUBLIC KEY-----|-----END PUBLIC KEY-----|\n/g, '');
}

const args = parseArgs(process.argv.slice(2));
const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));

let key;

if (args.key) {
  key = normalizeKey(args.key);
} else if (manifest.key) {
  key = manifest.key;
} else {
  key = generateKey();
}

const id = deriveId(key);

if (args.expectedId && args.expectedId !== id) {
  console.error(`expected id ${args.expectedId}, this key gives ${id}`);
  process.exit(1);
}

if (args.write) {
  const updated = {
    ...manifest,
    key,
    protocol_handlers: [
      {
        protocol: PROTOCOL,
        name: manifest.name,
        uriTemplate: `chrome-extension://${id}/${HANDLER_PAGE}?source=%s`,
      },
    ],
  };

  if (JSON.stringify(manifest) === JSON.stringify(updated)) {
    console.log(`Manifest already pins this key and handler (${id}), nothing to write`);
  } else {
    fs.writeFileSync(MANIFEST_PATH, `${JSON.stringify(updated, null, 4)}\n`);
    console.log(`Wrote key and protocol handler to ${MANIFEST_PATH}`);
  }
}

console.log(`extension id: ${id}`);
console.log(`key:          ${key}`);
