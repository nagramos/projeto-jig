// Prévia de teste do jig 3D: abre o módulo do site sozinho numa página.
// Parâmetros na URL: ?cor=iwashi&molde=longo&parado  (parado = prefers-reduced-motion)
import * as THREE from 'three';
import { montarJig } from '../../../../src/lib/jig3d.js';
const p = new URLSearchParams(location.search);
const palco = document.getElementById('palco');
const jig = montarJig(THREE, palco, { reduz: p.has('parado') });
if (p.get('molde')) jig.molde(p.get('molde'));
jig.pinta(p.get('cor') || 'iwashi');
window.jig = jig;
