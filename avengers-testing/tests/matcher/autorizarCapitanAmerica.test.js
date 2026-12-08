const { autorizarCapitanAmerica } =
    require(`../../../src/matches/toBeFalsy/autorizarMisionCapitanAmerica`);
describe('autorizaciòn de mision de Capitan America', () => {

    test('Esperar negativa de Capitan America', () => {
        const energia = 60;
        const escudo = 40;
        const resultado = autorizarCapitanAmerica(
            energia,escudo);
        expect(resultado).toBeFalsy();
    });
});



