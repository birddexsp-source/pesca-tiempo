/* Notas de voz en sitio, spot y barrido (+ cada punto) y «próxima salida» en el Plan. */
const SHP = process.env.SHP || '';
const iso = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
async function grabar(t, ctx, ms = 1500) {
  await t.page.evaluate((c) => document.querySelector('#vz-' + c + ' [data-a="vz-rec"]').click(), ctx);
  await t.wait(ms);
  await t.page.evaluate((c) => document.querySelector('#vz-' + c + ' [data-a="vz-rec"]').click(), ctx);
  await t.wait(1500);
}
module.exports = {
  name: 'Notas de voz y próxima salida',
  async run(t) {
    await t.seed(); await t.goTab('salidas');
    await t.put('sites', 'tp', { name: 'Tompoi', lat: 43.4257, lon: -2.721, desc: '', createdAt: 3, status: 'pendiente', light: 'dia' });
    await t.put('sites', 'ot', { name: 'Otro sitio', lat: 43.41, lon: -2.70, desc: '', createdAt: 2, status: 'pendiente', light: 'dia' });
    await t.put('spots', 'ak', { name: 'Aita kala', siteId: 'tp', lat: 43.426, lon: -2.7206, minWave: 1.4, maxWave: 1.8, status: 'pendiente', createdAt: 5 });
    await t.put('spots', 'ot1', { name: 'Otro spot', siteId: 'ot', lat: 43.41, lon: -2.70, minWave: 1.4, maxWave: 1.8, status: 'pendiente', createdAt: 5 });
    for (let i = 0; i <= 3; i++) await t.put('forecast', iso(i), { date: iso(i), point: 'test', src: 'test', samples: [1, 4, 7, 10, 13, 16, 19, 22].map((h) => ({ h, wave: 1.6, period: 10, wind: 8, gust: 12 })), tides: [{ k: 'low', t: iso(i) + 'T05:00', h: 0.8 }, { k: 'high', t: iso(i) + 'T11:15', h: 3.9 }, { k: 'low', t: iso(i) + 'T17:30', h: 0.9 }, { k: 'high', t: iso(i) + 'T23:40', h: 3.8 }] });
    await t.wait(900); await t.reload(); await t.wait(1500);

    await t.case('Spot: grabas una nota de voz en el editor y se guarda con el spot', async () => {
      await t.page.evaluate(() => { const b = document.createElement('button'); b.setAttribute('data-a', 'edit-spot'); b.setAttribute('data-id', 'ak'); document.body.appendChild(b); b.click(); b.remove(); });
      await t.wait(600);
      t.ok('el editor tiene el bloque de voz', await t.has('#vz-spot'));
      await grabar(t, 'spot');
      t.ok('aparece el reproductor tras grabar', await t.has('#vz-spot audio'), (await t.T('#vz-spot')) || '');
      await t.shot(SHP + 'voz-spot');
      await t.tap('#sp-save', 900);
      const s = (await t.docs('spots')).find((x) => x.id === 'ak');
      t.ok('se guarda audios=[{id,t}] y no se pierde el resto', s.audios && s.audios.length === 1 && s.audios[0].id && s.audios[0].t && s.minWave === 1.4 && s.maxWave === 1.8, JSON.stringify(s));
    });

    await t.case('Spot: al volver a abrirlo sigue la nota y se puede quitar', async () => {
      await t.page.evaluate(() => { const b = document.createElement('button'); b.setAttribute('data-a', 'edit-spot'); b.setAttribute('data-id', 'ak'); document.body.appendChild(b); b.click(); b.remove(); });
      await t.wait(600);
      t.ok('la nota guardada se ve', (await t.N('#vz-spot .vzi')) === 1);
      await t.page.evaluate(() => document.querySelector('#vz-spot [data-a="vz-del"]').click()); await t.wait(200);
      t.ok('se quita', (await t.N('#vz-spot .vzi')) === 0);
      await t.tap('#sp-save', 900);
      const s = (await t.docs('spots')).find((x) => x.id === 'ak');
      t.ok('queda sin audios', !s.audios || s.audios.length === 0, JSON.stringify(s.audios));
    });

    await t.case('Sitio: nota de voz y «Es la próxima salida» al editarlo', async () => {
      await t.page.evaluate(() => { const b = document.createElement('button'); b.setAttribute('data-a', 'edit-site'); b.setAttribute('data-id', 'tp'); document.body.appendChild(b); b.click(); b.remove(); });
      await t.wait(600);
      t.ok('está el bloque de voz y la casilla', (await t.has('#vz-site')) && (await t.has('#si-prox')));
      await grabar(t, 'site');
      await t.page.evaluate(() => { const c = document.getElementById('si-prox'); c.checked = true; c.dispatchEvent(new Event('change', { bubbles: true })); });
      await t.shot(SHP + 'voz-sitio');
      await t.tap('#si-save', 900);
      const s = (await t.docs('sites')).find((x) => x.id === 'tp');
      t.ok('se guarda audios y prox, sin tocar nombre ni estado', s.audios && s.audios.length === 1 && s.prox === true && s.name === 'Tompoi' && s.status === 'pendiente', JSON.stringify(s));
    });

    await t.case('Plan: la próxima salida sale la primera en «Por investigar» y marcada', async () => {
      await t.goTab('hoy'); await t.wait(1500);
      const r = await t.page.evaluate(() => { const l = [].map.call(document.querySelectorAll('.ppend'), (x) => x.innerText.replace(/\s+/g, ' ')); return l; });
      t.ok('hay dos pendientes y Tompoi/Aita kala va primero', r.length >= 2 && /Aita kala/.test(r[0]), JSON.stringify(r));
      t.ok('lleva la etiqueta «Próxima salida»', /próxima salida/i.test(r[0] || ''), JSON.stringify(r));
      t.ok('el otro no la lleva', !/próxima salida/i.test(r[1] || ''), JSON.stringify(r));
      await t.shot(SHP + 'plan-proxima');
    });

    await t.case('Barrido: nota de voz en el punto y en el barrido se guardan', async () => {
      await t.goTab('salidas'); await t.wait(600);
      await t.tap('[data-a="sw-new"]', 700);
      t.ok('el barrido tiene su bloque de voz', await t.has('#vz-sweep'));
      await t.tap('[data-a="sw-mark"]', 800);
      t.ok('el punto tiene su bloque de voz', await t.has('#vz-mark'));
      await t.page.evaluate(() => { const m = document.querySelector('[data-a="sw-map"]'); });
      await grabar(t, 'mark');
      t.ok('se oye lo grabado en el punto', await t.has('#vz-mark audio'));
      await t.shot(SHP + 'voz-barrido-punto');
      // sin GPS en el test: si hace falta ubicación, se pone a mano
      await t.page.evaluate(() => { const b = document.querySelector('[data-a="sw-save"]'); b && b.click(); }); await t.wait(1200);
      const b = (await t.docs('barridos'))[0];
      const m = b && b.marks && b.marks[0];
      t.ok('el punto guarda audios', !!m && m.audios && m.audios.length === 1 && !!m.audios[0].id, JSON.stringify(b));
      await grabar(t, 'sweep');
      const b2 = (await t.docs('barridos'))[0];
      t.ok('el barrido guarda su nota general', b2.audios && b2.audios.length === 1, JSON.stringify(b2.audios));
    });
  }
};
