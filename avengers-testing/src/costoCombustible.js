function costoCombustible(
    cantidad,
    costo,
    impuesto){
        const total = cantidad * costo;
        const conImpuesto = total + (total * impuesto);
        return conImpuesto;
    }



module.exports = { costoCombustible };




