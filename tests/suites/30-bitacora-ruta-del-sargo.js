/* La Bitácora de La Ruta del Sargo, integrada en la Libretilla, el Libro del maestro y la ficha del sargo. */
module.exports = {
  name: 'Bitácora La Ruta del Sargo',
  async run(t) {
    await t.seed(); await t.goTab('salidas');
    await t.case('Libretilla: ideas nuevas con su fuente y ajustes por situación', async () => {
      await t.goTab('hoy'); await t.wait(1400);
      const x = await t.page.evaluate(() => { const d = document.querySelector('details[data-uk="lib"]'); d.open = true; return { txt: d.textContent.replace(/\s+/g, ' '), hrefs: [...d.querySelectorAll('a')].map(a => a.href) }; });
      t.ok('cebo blando y duro, carnada pequeña y bajo los pies están', /blando y uno duro/.test(x.txt) && /carnada más pequeña/.test(x.txt) && /bajo los pies/.test(x.txt));
      t.ok('mitos y fuentes que discrepan nuevos', /Cuando quieren picar, pican con cualquier cosa/.test(x.txt) && /¿Cerca o lejos\?/.test(x.txt) && /¿Mejillón congelado\?/.test(x.txt));
      t.ok('la sal 30 / azúcar 70 está como ajuste', /30 % de sal y 70 % de azúcar/.test(x.txt));
      t.ok('cada idea cita la Bitácora con enlace', x.hrefs.some(h => /larutadelsargo\.com\/bitacora/.test(h)) && /Bitácora 8-nov/.test(x.txt) && /Bitácora 22-nov/.test(x.txt) && /Bitácora 6-dic/.test(x.txt));
      t.ok('el pie cuenta la bitácora como fuente', /bitácora de un pescador/.test(x.txt));
    });
    await t.case('Ficha del sargo: cebos, mitos y fuente', async () => {
      await t.page.evaluate(() => { const b = document.createElement('button'); b.setAttribute('data-a', 'sp-open'); b.setAttribute('data-k', 'sargo'); document.body.appendChild(b); b.click(); b.remove(); }); await t.wait(900);
      await t.tap('[data-a="spx-tab"][data-v="pes"]', 400);
      const pes = await t.T('.spp[data-p="pes"]');
      t.ok('mejillón y gamba con lo de la bitácora', /Cebo de confianza de La Ruta del Sargo/.test(pes) && /30 % sal y 70 % azúcar/.test(pes), pes.slice(0, 400));
      await t.tap('[data-a="spx-tab"][data-v="mit"]', 400);
      await t.page.evaluate(() => document.querySelectorAll('.spmit').forEach(d => { d.open = true; })); await t.wait(300);
      const mit = await t.T('.spp[data-p="mit"]');
      t.ok('mito del mejillón enlazado a tus datos y mito de «cualquier cosa»', /cebo rey del sargo/.test(mit) && /Cuando quieren picar/.test(mit) && /Faltan datos|Tus datos/.test(mit), mit.slice(0, 500));
      await t.tap('[data-a="spx-tab"][data-v="leg"]', 400);
      const hrefs = await t.page.evaluate(() => [...document.querySelectorAll('a.spsrc')].map(a => a.href));
      t.ok('La Ruta del Sargo sale entre las fuentes con enlace', hrefs.some(h => /larutadelsargo\.com\/bitacora/.test(h)), JSON.stringify(hrefs));
    });
  }
};
