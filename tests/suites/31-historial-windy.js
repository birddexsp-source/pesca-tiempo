/* Historial de partes de Windy y «antes de cada salida» (Capturas → Historial). */
module.exports = {
  name: 'Historial de partes y análisis previo',
  async run(t) {
    await t.seed();
    const smp = (w, v) => [1, 4, 7, 10, 13, 16, 19, 22].map(h => ({ h, wave: w, period: 10, wind: v, gust: v + 5 }));
    const f = (date, w, v) => t.put('forecast', date, { date, point: 'test', src: 'test', samples: smp(w, v), tides: [{ k: 'low', h: 0.5, t: date + 'T09:30' }, { k: 'high', h: 4, t: date + 'T15:50' }] });
    await f('2026-12-20', 4.2, 30); await f('2026-12-21', 3.5, 25); await f('2026-12-22', 3.1, 20); await f('2026-12-10', 1.0, 6);
    await t.put('trips', 'h1', { date: '2026-12-23', mode: 'Corcho', siteId: 's1', siteName: 'Matxitxako', stops: [{ id: 'a', spotId: 'sp1', spotName: 'Punta del faro', tags: ['Mucha alga', 'Sin picadas'] }], eventos: [{ type: 'agua', v: 'tomadilla', t: 1 }], equipos: [] });
    await t.put('trips', 'h2', { date: '2026-12-11', mode: 'Corcho', siteId: 's1', siteName: 'Matxitxako', stops: [{ id: 'b', spotId: 'sp1', spotName: 'Punta del faro', tags: [] }], equipos: [] });
    await t.put('catches', 'c1', { tripId: 'h2', date: '2026-12-11', siteName: 'Matxitxako', items: [{ species: 'Sargo', key: 'sargo', n: 2, size: 'S', st: 'lib', stopId: 'b' }] });
    await t.wait(900); await t.goTab('capturas');
    await t.case('Capturas tiene la pestaña Historial', async () => {
      t.ok('botón Historial junto a Especies', await t.has('[data-a="capview"][data-v="historial"]'));
      await t.tap('[data-a="capview"][data-v="historial"]', 600);
    });
    await t.case('Cada salida muestra los 3 días previos, racha y última mar', async () => {
      const x = await t.T('main');
      t.ok('la salida del 23 enseña D-1 con 3,1 m y la racha de 3 días ≥2,5 m', /D-1/.test(x) && /3 días seguidos ≥2,5 m antes/.test(x), x.slice(0, 600));
      t.ok('última mar ≥3 m hace 1 día', /última mar ≥3 m: hace 1 día/.test(x));
      t.ok('alga y agua tomadilla anotadas', /Mucha alga/.test(x) && /Agua · tomadilla/.test(x));
      t.ok('peces del 11-dic: 2', /2 peces/.test(x));
      t.ok('lectura rápida con grupos', /Lectura rápida/.test(x) && /Con mucha alga/.test(x));
    });
    await t.case('Lista de partes de Windy', async () => {
      t.ok('filas por día con ola, viento y marea', (await t.N('.hirow')) >= 4 && /▲15:50 4/.test(await t.T('main')));
      t.ok('sin desbordes', (await t.overflow()).length === 0, JSON.stringify(await t.overflow()));
    });
    await t.case('Filtrar por sitio', async () => {
      t.ok('hay chip de sitio', await t.has('[data-a="hi-site"][data-s="Matxitxako"]'));
      await t.tap('[data-a="hi-site"][data-s="Matxitxako"]', 500);
      t.ok('sigue en Historial con filtro activo', /compara las salidas de un mismo sitio/.test(await t.T('main')));
      await t.tap('[data-a="hi-site"][data-s=""]', 400);
    });
    await t.shot('31-historial');
  }
};
