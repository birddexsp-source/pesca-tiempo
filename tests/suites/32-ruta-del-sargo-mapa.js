/* Capa de pesqueros de La Ruta del Sargo en el mapa (pin naranja en rombo, activable). */
module.exports = {
  name: 'Mapa: pesqueros de La Ruta del Sargo',
  async run(t) {
    await t.seed(); await t.goTab('mapa'); await t.wait(1500);
    await t.case('Los 30 puntos salen con pin propio y botón para quitarlos', async () => {
      t.ok('30 pines naranjas', (await t.N('.rds-pin')) === 30, String(await t.N('.rds-pin')));
      t.ok('botón de la capa', await t.has('.rds-tg'));
      await t.tap('.rds-tg', 400);
      t.ok('al apagarla no queda ninguno', (await t.N('.rds-pin')) === 0);
      await t.tap('.rds-tg', 400);
      t.ok('al encenderla vuelven', (await t.N('.rds-pin')) === 30);
    });
    await t.case('El popup dice que es de La Ruta del Sargo y da las coordenadas', async () => {
      await t.page.evaluate(() => document.querySelector('.rds-pin').click()); await t.wait(500);
      const x = await t.T('.rds-pop');
      t.ok('fuente, nombre, coordenadas y enlace', /La Ruta del Sargo · Pesquero/i.test(x) && /\d{2}\.\d{5}, -\d\.\d{5}/.test(x) && /Cómo llegar/.test(x), x);
    });
    await t.case('Los puntos ajenos no se mezclan con tus sitios', async () => {
      const d = await t.docs('sites'); t.ok('siguen siendo solo tus 2 sitios', d.length === 2, String(d.length));
    });
    await t.shot('32-rds-mapa');
  }
};
