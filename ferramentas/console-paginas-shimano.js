// Jigpedia: salva as páginas de produto da Shimano (jigs, blades, vibrações) pelo SEU navegador.
// Por que: o site da Shimano bloqueia acessos feitos de servidores; no seu Chrome ele abre normalmente.
// Como usar (Mac): 1) abra https://fish.shimano.com/ja-JP/ no Chrome; 2) Cmd+Option+J abre o Console;
// 3) se o Chrome pedir, digite  allow pasting  e Enter; 4) cole este arquivo inteiro e Enter; 5) responda OK à pergunta.
// Ele pede 1 página a cada ~2 segundos, para sozinho se o site bloquear e baixa arquivos shimano_paginas_1.json, _2.json...
// (se o Chrome perguntar sobre vários downloads, clique em Permitir). Para parar antes: digite  window.__parar = true
(async () => {
  const CONHECIDOS = [
"https://fish.shimano.com/ja-JP/product/lure/rockyshore_etc/jig/a155f00000c6djoqa3_p.html",
"https://fish.shimano.com/ja-JP/product/lure/rockyshore_etc/jig/a155f00000c5cx8qaf_p.html",
"https://fish.shimano.com/ja-JP/product/lure/rockyshore_etc/jig/a155f00000c5cvcqav_p.html",
"https://fish.shimano.com/ja-JP/product/lure/rockyshore_etc/jig/a155f00000c5cv8qaf_p.html",
"https://fish.shimano.com/ja-JP/product/lure/rockyshore_etc/jig/a15f900000e5lgxiaf.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a155f00000c6dj5qan_p.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a155f00000c6dixqan_p.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a155f00000c5cwvqaf_p.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a155f00000dpohmqa1.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/blade/a155f00000eogoqqah.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a155f00000dprb6qad.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a15f900000e5loyiav.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/blade/a155f00000cpdkhqa5.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a155f00000dprbbqat.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a15f900000fctkqiah.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a15f900000fctkmiah.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a15f900000deawpiab.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a15f900000eimmaia3.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a155f00000dqsbvqa5.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a15fp00000bjwkvqaj.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a15f900000famv4iad.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a155f00000dpwu2qaf.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a155f00000c5cq9qaf_p.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a155f00000c5cwyqaf_p.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a155f00000c5csiqav_p.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a155f00000c5cyfqaf_p.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a155f00000c5crgqav_p.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a155f00000c5csoqav_p.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a155f00000c5cyiqaf_p.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a155f00000c5ctyqav_p.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a155f00000c5cteqaf_p.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/blade/a155f00000ds01oqar.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a155f00000drzz8qab.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a155f00000dprbmqat.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a155f00000c5cytqav_p_1.html",
"https://fish.shimano.com/ja-JP/product/lure/lightgame/jig_vibration_blade/a155f00000c5cugqav_p.html",
"https://fish.shimano.com/ja-JP/product/lure/lightgame/jig_vibration_blade/a155f00000c6difqa3_p.html",
"https://fish.shimano.com/ja-JP/product/lure/lightgame/jig_vibration_blade/a155f00000c5cyiqav_p.html",
"https://fish.shimano.com/ja-JP/product/lure/lightgame/jig_vibration_blade/a155f00000cbvyjqan.html",
"https://fish.shimano.com/ja-JP/product/lure/surf/jig_spoon/a155f00000c5cqiqaf.html",
"https://fish.shimano.com/ja-JP/product/lure/surf/jig_spoon/a155f00000cbvwfqan.html",
"https://fish.shimano.com/ja-JP/product/lure/surf/jig_spoon/a155f00000c6di9qan.html",
"https://fish.shimano.com/ja-JP/product/lure/surf/jig_spoon/a155f00000c5cszqav.html",
"https://fish.shimano.com/en-SG/product/lures/lightsaltlure/metaljig/a155f00000c5cuaqav_p.html",
"https://fish.shimano.com/ja-JP/product/lure/seabass/vibration_blade/a155f00000enhciqap.html",
"https://fish.shimano.com/ja-JP/product/lure/offshorejigging/jig/a155f00000cpdkhqa5.html"
];
  const dorme = ms => new Promise(r => setTimeout(r, ms));
  const log = (...a) => console.log('%c[Jigpedia]', 'color:#c8402a;font-weight:bold', ...a);
  if (location.hostname !== 'fish.shimano.com') { alert('Abra primeiro uma página de https://fish.shimano.com/ e rode de novo.'); return; }
  window.__parar = false;
  const pegar = async url => { const r = await fetch(url, { credentials: 'same-origin', headers: { Accept: 'text/html' } }); return { status: r.status, texto: r.ok ? await r.text() : '' }; };

  // 1) descobre outras páginas de jig pelo mapa do site (sitemap); se não achar, segue só com as conhecidas
  const achadas = new Set(); const fila = ['/sitemap.xml', '/ja-JP/sitemap.xml']; const vistos = new Set();
  while (fila.length && vistos.size < 25) {
    const u = fila.shift(); if (vistos.has(u)) continue; vistos.add(u);
    try {
      const r = await pegar(u); if (r.status !== 200) continue;
      for (const m of r.texto.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)) {
        const l = m[1].replace(/&amp;/g, '&');
        if (/\.xml(\?|$)/.test(l)) { if (!/\/[a-z]{2}-[A-Z]{2}\//.test(l) || /ja-JP/.test(l)) fila.push(new URL(l).pathname); }
        else if (/\/ja-JP\/product\/lure\/[^/]+\/[^/]*(jig|blade|vibration|spoon)[^/]*\/.*\.html/i.test(l)) achadas.add(l.split('#')[0]);
      }
    } catch (e) { /* segue */ }
    await dorme(400);
  }
  const todas = [...new Set([...CONHECIDOS, ...achadas])];
  const novas = todas.filter(u => !CONHECIDOS.includes(u));
  log(`Páginas: ${CONHECIDOS.length} conhecidas + ${novas.length} novas achadas no mapa do site = ${todas.length}.`);
  if (!confirm(`Baixar ${todas.length} páginas da Shimano (${novas.length} novas)? Leva uns ${Math.ceil(todas.length * 2 / 60)} minutos. Não feche a aba.`)) return;

  // 2) baixa uma por vez, com pausa; para se o site bloquear
  let parte = [], bytes = 0, n = 0, falhas = [], seguidas = 0;
  const salvar = () => { if (!parte.length) return; n++; const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(parte)], { type: 'application/json' })); a.download = `shimano_paginas_${n}.json`; document.body.appendChild(a); a.click(); a.remove(); log(`Arquivo ${n} baixado (${parte.length} páginas).`); parte = []; bytes = 0; };
  for (const [i, url] of todas.entries()) {
    if (window.__parar) { log('Parado por você.'); break; }
    try {
      const r = await pegar(url);
      if (r.status === 200) {
        seguidas = 0;
        const html = r.texto.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, '');
        parte.push({ url, status: 200, html }); bytes += html.length;
      } else { falhas.push(url + ' -> ' + r.status); seguidas++; parte.push({ url, status: r.status, html: '' }); }
    } catch (e) { falhas.push(url + ' -> erro ' + e.message); seguidas++; }
    if (seguidas >= 3) { log('O site recusou 3 pedidos seguidos. Parei para não insistir. Mande o que baixou e me avise.'); break; }
    log(`${i + 1} de ${todas.length}`);
    if (bytes > 12e6) salvar();
    await dorme(1500 + Math.random() * 1000);
  }
  salvar();
  log(`Pronto. Falhas: ${falhas.length}.`, falhas.slice(0, 10));
})();
