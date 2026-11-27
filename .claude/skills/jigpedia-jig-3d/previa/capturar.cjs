// Capturas do jig 3D em ângulos fixos (WebGL por software).
// Uso: node capturar.cjs <pasta-da-previa> <prefixo-saida> [cor] [molde] [angulos em rad, vírgula]
//      node capturar.cjs <pasta-da-previa> <pasta-quadros> [cor] [molde] volta:120   -> quadros de uma volta inteira
// Vídeo da volta: ffmpeg -framerate 24 -i <pasta>/%03d.png -vf "scale=1280:-2,format=yuv420p" -c:v libx264 -crf 18 volta.mp4
const { chromium } = require('playwright');
const fs = require('fs');
const [,, previa, saida, cor = 'iwashi', molde = 'longo', angs = '-0.26,0,-0.8,-1.3'] = process.argv;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'] });
  const pg = await b.newPage({ viewport: { width: 1000, height: 400 }, reducedMotion: 'reduce', deviceScaleFactor: 2 });
  const erros = []; pg.on('pageerror', e => erros.push(e.message));
  await pg.goto(`file://${require('path').resolve(previa)}/index.html?parado&cor=${cor}&molde=${molde}`);
  await pg.waitForTimeout(3500);
  let lista, nome;
  if (angs.startsWith('volta:')) {
    const n = +angs.slice(6); fs.mkdirSync(saida, { recursive: true });
    lista = Array.from({ length: n }, (_, i) => -0.26 + i * 2 * Math.PI / n);
    nome = i => `${saida}/${String(i).padStart(3, '0')}.png`;
  } else { lista = angs.split(',').map(Number); nome = i => `${saida}-${i}.png`; }
  for (const [i, a] of lista.entries()) {
    await pg.evaluate(a => jig.girar(a), a); await pg.waitForTimeout(700);
    await pg.screenshot({ path: nome(i) });
  }
  console.log(erros.join('\n') || 'sem erros'); await b.close();
})();
