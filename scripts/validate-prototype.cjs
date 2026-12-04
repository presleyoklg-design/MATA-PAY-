#!/usr/bin/env node
'use strict';

// Static safety/consistency checks for the MATA-PAY demo prototype.
// Run from the repository root: node scripts/validate-prototype.cjs

const fs = require('node:fs');
const path = require('node:path');

const root = process.cwd();
const htmlPath = path.join(root, 'index.html');
const errors = [];
const warnings = [];

if (!fs.existsSync(htmlPath)) {
  console.error('ECHEC: index.html introuvable.');
  process.exit(1);
}

const html = fs.readFileSync(htmlPath, 'utf8');
const ids = [...html.matchAll(/\bid\s*=\s*["']([^"']+)["']/gi)].map(m => m[1]);
const seen = new Set();
const duplicates = new Set();
for (const id of ids) {
  if (seen.has(id)) duplicates.add(id);
  seen.add(id);
}
if (duplicates.size) errors.push('IDs HTML dupliqués : ' + [...duplicates].join(', '));

const refs = [...html.matchAll(/(?:src|href)\s*=\s*["']([^"']+)["']/gi)]
  .map(m => m[1])
  .filter(ref => !/^(?:https?:|mailto:|tel:|#|data:|javascript:)/i.test(ref));

for (const ref of refs) {
  const clean = decodeURIComponent(ref.split(/[?#]/)[0]);
  if (!clean || clean.startsWith('//')) continue;
  const target = path.resolve(root, clean.replace(/^\.\//, ''));
  if (!target.startsWith(root + path.sep) && target !== htmlPath) {
    errors.push('Référence locale sortant du dépôt : ' + ref);
  } else if (!fs.existsSync(target)) {
    errors.push('Fichier local référencé absent : ' + ref);
  }
}

const hasDemoNotice = /prototype|démonstration|simulation/i.test(html);
if (!hasDemoNotice) warnings.push('Vérifier que le caractère démonstratif est clairement indiqué.');
const hasStorage = /localStorage|sessionStorage/.test(html);
if (hasStorage) warnings.push('Stockage navigateur détecté : données locales, non synchronisées et non adaptées aux données réelles.');

console.log('MATA-PAY — contrôle statique');
console.log('IDs uniques analysés : ' + seen.size);
console.log('Références locales analysées : ' + refs.length);
if (hasStorage) console.log('Stockage navigateur : détecté');
for (const warning of warnings) console.warn('AVERTISSEMENT: ' + warning);
for (const error of errors) console.error('ERREUR: ' + error);

if (errors.length) {
  console.error('Résultat : ECHEC (' + errors.length + ' erreur(s)).');
  process.exit(1);
}
console.log('Résultat : OK statique. Tester également dans un vrai navigateur mobile et ordinateur.');
