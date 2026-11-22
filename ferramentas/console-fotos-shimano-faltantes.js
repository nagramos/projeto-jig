// Jigpedia: baixa pelo SEU navegador as 37 fotos de cor da Shimano que faltam no catálogo (o servidor de imagens bloqueia servidores).
// Como usar (Mac): 1) abra esta foto numa aba do Chrome:  https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_5VJLX13Y00.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg
// 2) Cmd+Option+J abre o Console; se pedir, digite  allow pasting  e Enter; 3) cole este arquivo inteiro e Enter;
// 4) se o Chrome perguntar sobre vários downloads, clique em Permitir. As fotos vão para a pasta Downloads (SKU_*.jpg).
// 5) Selecione todas as SKU_*.jpg, clique com o botão direito > Comprimir, e me mande o arquivo .zip.
(async () => {
  const fotos = [
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_5VJLX13Y00.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_5VJLX13Y00"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_5VJLX13Y01.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_5VJLX13Y01"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_5VJLX13Y02.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_5VJLX13Y02"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_5VJLX13Y03.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_5VJLX13Y03"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_5VJLX13Y04.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_5VJLX13Y04"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_5VJLX13Y05.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_5VJLX13Y05"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_5VJLX13Y06.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_5VJLX13Y06"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_SC000239502.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_SC000239502"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_SC000239503.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_SC000239503"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_SC000239504.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_SC000239504"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_SC000239505.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_SC000239505"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_SC000240807.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_SC000240807"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_SC000240808.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_SC000240808"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_SC000240809.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_SC000240809"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_SC000240810.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_SC000240810"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_SC000240811.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_SC000240811"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_SC000240812.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_SC000240812"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_SC000240813.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_SC000240813"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_SC000240814.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_SC000240814"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_SC000239437.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_SC000239437"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_SC000239518.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_SC000239518"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_SC000239519.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_SC000239519"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_SC000239520.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_SC000239520"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_SC000239521.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_SC000239521"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_SC000239522.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_SC000239522"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_SC000239442.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_SC000239442"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_SC000239443.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_SC000239443"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_SC000239444.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_SC000239444"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_SC000239445.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_SC000239445"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_SC000239446.jpg/jcr:content/renditions/cq5dam.web.962.962.jpeg",
"SKU_SC000239446"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_5VJJT32U00.jpg/jcr:content/renditions/cq5dam.web.289.289.jpeg",
"SKU_5VJJT32U00"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_5VJJT32U01.jpg/jcr:content/renditions/cq5dam.web.289.289.jpeg",
"SKU_5VJJT32U01"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_5VJJT32U02.jpg/jcr:content/renditions/cq5dam.web.289.289.jpeg",
"SKU_5VJJT32U02"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_5VJJT32U03.jpg/jcr:content/renditions/cq5dam.web.289.289.jpeg",
"SKU_5VJJT32U03"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_5VJJT32U04.jpg/jcr:content/renditions/cq5dam.web.289.289.jpeg",
"SKU_5VJJT32U04"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_5VJJT32U05.jpg/jcr:content/renditions/cq5dam.web.289.289.jpeg",
"SKU_5VJJT32U05"
],
[
"https://dassets2.shimano.com/content/dam/Shimanofish/Common/Productsrelated/cg2SHIFGlobalLURE/SICPlanningProducts/SKU/SKU_5VJJT32U06.jpg/jcr:content/renditions/cq5dam.web.289.289.jpeg",
"SKU_5VJJT32U06"
]
];
  if (location.hostname !== 'dassets2.shimano.com') { alert('Esta aba não é a da foto. Abra a foto do passo 1 (o endereço tem que começar com dassets2.shimano.com), cole o script nessa aba e rode de novo.'); return; }
  let ok = 0, erro = 0, seguidas = 0;
  for (const [url, sku] of fotos) {
    try {
      const r = await fetch(url);
      if (!r.ok) throw new Error(r.status);
      const a = document.createElement('a');
      a.href = URL.createObjectURL(await r.blob());
      a.download = sku + '.jpg';
      document.body.appendChild(a); a.click(); a.remove();
      ok++; seguidas = 0;
    } catch (e) { erro++; seguidas++; console.log('falhou', sku, e.message); }
    if (seguidas >= 3) { console.log('Parei: 3 falhas seguidas. Confira se esta aba é a da foto (dassets2.shimano.com).'); break; }
    console.log(ok + erro, 'de', fotos.length);
    await new Promise(r => setTimeout(r, 900));
  }
  console.log('Pronto:', ok, 'fotos baixadas,', erro, 'falhas.');
})();
