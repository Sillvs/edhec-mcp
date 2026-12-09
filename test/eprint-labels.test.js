// Run: npm test   (no network, no browser)
// German labels read live from PaperCut MF 26.0.5 at eprinting.edhec.edu on 2026-12-09;
// English ones are what the original selectors were built from.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { L } from '../src/eprint.js';

const UI = {
  en: {
    submitJob: 'Submit a Job »',
    printOptions: '2. Print Options and Account Selection »',
    copies: 'Copies',
    uploadDocs: '3. Upload Documents »',
    uploadComplete: 'Upload & Complete »',
    selectPrinter: 'Please select a printer.',
  },
  de: {
    submitJob: 'Druckauftrag aufgeben',
    printOptions: '2. Druckeinstellungen und Kontenauswahl »',
    copies: 'Kopien',
    uploadDocs: '3. Dokument hochladen »',
    uploadComplete: 'Hochladen und fertigstellen »',
    selectPrinter: 'Bitte einen Drucker auswählen.',
  },
};

for (const [lang, labels] of Object.entries(UI)) {
  test(`ePrinting wizard labels match the ${lang} PaperCut UI`, () => {
    for (const [key, text] of Object.entries(labels)) assert.match(text, L[key], `${lang}.${key}: "${text}"`);
  });
}

test('ePrinting step labels do not match each other', () => {
  assert.doesNotMatch('3. Dokument hochladen »', L.uploadComplete);
  assert.doesNotMatch('Hochladen und fertigstellen »', L.uploadDocs);
  assert.doesNotMatch('« 2. Druckeinstellungen', L.printOptions);
});
