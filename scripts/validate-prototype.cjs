#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const htmlPath = path.join(__dirname, '..', 'index.html');
if (!fs.existsSync(htmlPath)) {
  throw new Error('index.html est introuvable.');
}

const html = fs.readFileSync(htmlPath, 'utf8');
const checks = [
  ['diaporama de bienvenue', /reference-slide/.test(html)],
  ['sélecteur de photo de profil', /profile-photo-trigger/.test(html)],
  ['champ de téléversement de photo', /profile-photo-input/.test(html)],
  ['espace Épargne', /Épargne/.test(html)],
  ['espace Crédit', /Crédit/.test(html)],
  ['carte Mobikisi', /Mobikisi/.test(html)],
  ['indication de simulation', /simulation|simulé|fictif/i.test(html)],
  ['liaison au contrôle API', /\/api\/v1\/health/.test(html)],
  ['vérification de l’identité du backend', /MATA-PAY ADMIN API/.test(html)],
  ['mode financier simulé vérifié', /simulation-only/.test(html)],
  ['requête sans cookies ni identifiants', /credentials:\s*['"]omit['"]/.test(html)],
  ['adresse API validée en HTTPS', /Une adresse HTTPS est obligatoire/.test(html)],
  ['formulaire de création de compte client', /customer-api-register/.test(html)],
  ['vérification e-mail client', html.includes('customers/verify-email')],
  ['renvoi du code client', html.includes('customers/resend-verification')],
  ['connexion et profil client', html.includes('customers/login') && html.includes('customers/me')],
  ['déconnexion client', html.includes('customers/logout')],
  ['synchronisation du profil client', html.includes('customers/me') && html.includes('method:"PATCH"') && html.includes('customer-api-sync-profile')],
  ['jeton client non persisté', html.includes('let customerSessionToken=null') && !html.includes('localStorage.setItem("customerSessionToken"')],
];


const projectRoot = path.join(__dirname, '..');
const localAssets = [...html.matchAll(/(?:src|href)=["']([^"']+)["']/g)]
  .map((match) => match[1])
  .filter((value) => value && !value.startsWith('#') && !/^(https?:|data:|mailto:|tel:|javascript:)/i.test(value));
const missingAssets = localAssets.filter((asset) => !fs.existsSync(path.join(projectRoot, asset)));
if (missingAssets.length > 0) {
  throw new Error('Ressources locales introuvables : ' + missingAssets.join(', '));
}
console.log('PASS — ' + localAssets.length + ' référence(s) de ressource locale(s) vérifiée(s)');

const inlineScripts = [...html.matchAll(/<script\b(?![^>]*\bsrc\s*=)[^>]*>([\s\S]*?)<\/script>/gi)];
if (inlineScripts.length === 0) {
  throw new Error('Aucun script JavaScript intégré trouvé.');
}

for (let index = 0; index < inlineScripts.length; index += 1) {
  const source = inlineScripts[index][1];
  try {
    new vm.Script(source, { filename: `index.html:inline-script-${index + 1}` });
  } catch (error) {
    console.error(`Erreur de syntaxe JavaScript dans le script ${index + 1}:`);
    throw error;
  }
}

let failed = false;
for (const [label, passed] of checks) {
  console.log(`${passed ? 'PASS' : 'FAIL'} — ${label}`);
  if (!passed) failed = true;
}
console.log(`PASS — syntaxe de ${inlineScripts.length} script(s) JavaScript vérifiée`);

if (failed) {
  process.exitCode = 1;
} else {
  console.log('Validation structurelle terminée. Ces contrôles ne remplacent pas les tests dans un navigateur.');
}
