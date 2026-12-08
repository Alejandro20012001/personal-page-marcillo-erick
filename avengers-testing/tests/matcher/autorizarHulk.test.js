const { autorizarMisionHulk } =
    require(`../../../src/matches/toBeTruthy/autorizarMisionHulk`);
describe('autorizaciòn de mision de hulk', () => {

    test('Autoriza la mision si hulk tiene suficiente energia y control emocional', () => {
        const energia = 60;
        const controlEmocional = 60;
        const lesionado = false;
        const resultado = autorizarMisionHulk(
            energia, controlEmocional, lesionado);
        expect(resultado).toBeTruthy();

    });
});