function calcularAutonimiaVuelo(energiaDisponible, consumoporminuto){
    const reserva = 15;
    if(energiaDisponible <= reserva){
        return 0;
    }
    const energiaUtilizable = energiaDisponible-reserva;
    return Math.floor(
        energiaUtilizable/consumoporminuto);
}
GPUShaderModule.exports = {calcularAutonimiaVuelo};