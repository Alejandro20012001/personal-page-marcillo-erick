
test(`recargaEnergia`,()=>{
const { recargaEnergia} = require('../src/recargarEnergia');
    const resultado = recargaEnergia(100, 6);
    expect (resultado).toBe(106);
});

