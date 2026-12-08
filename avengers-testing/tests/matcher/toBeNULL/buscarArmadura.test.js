const {buscarArmadura}=
require(`../../../src/matches/toBeFalsy/buscarArmadura`);
describe('Prueba de buscar armadura', () => {

    test ('Buscar armadura que devuelva null',() =>{
        const ArmadurasAEvaluar = [
            {nombre: "IronMan", modelo: 'X35',energia: 80},
            {nombre: "Thor", modelo: 'Z54', energia: 70},
            {nombre: "Locy", modelo: 'B81',energia; 80},
        ];
    const modeloBuscar = 'X77';
    const resultado = buscarArmadura(
        ArmadurasAEvaluar. modeloBuscar),
        expect(resultado).toBeNull();
    )}


