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

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
const key = manifest.key || generateKey();
const id = deriveId(key);

if (process.argv.includes('--write')) {
  manifest.key = key;
  manifest.protocol_handlers = [
    {
      protocol: PROTOCOL,
      name: manifest.name,
      uriTemplate: `chrome-extension://${id}/${HANDLER_PAGE}?source=%s`,
    },
  ];
  fs.writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 4)}\n`);
  console.log(`Wrote key and protocol handler to ${MANIFEST_PATH}`);
}

console.log(`extension id: ${id}`);
console.log(`key:          ${key}`);
