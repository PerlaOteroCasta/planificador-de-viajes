// viajes.js

// Array para guardar los destinos
const destinos = [];

// Función para calcular el costo del viaje (función de flecha)
const calcularCosto = (destino, transporte) => {
    let costoBase = 0;

    // Costo base por destino
    if (destino === "Paris") {
        costoBase = 500;
    } else if (destino === "Londres") {
        costoBase = 400;
    } else if (destino === "New York") {
        costoBase = 600;
    } else if (destino === "Tokyo") {
        costoBase = 800; // Nuevo destino
    } else if (destino === "Roma") {
        costoBase = 450; // Nuevo destino
    }

    // Costo adicional por tipo de transporte
    if (transporte === "Avión") {
        costoBase += 200;
    } else if (transporte === "Tren") {
        costoBase += 100;
    } else if (transporte === "Autobús") {
        costoBase += 50; // Nueva opción de transporte
    }

    return costoBase;
};

// Función para registrar un destino de viaje (función de flecha)
const registrarDestino = (destino, fecha, transporte) => {
    const nuevoViaje = {
        destino,
        fecha,
        transporte,
        costo: calcularCosto(destino, transporte)
    };

    destinos.push(nuevoViaje);
};

// Función para mostrar el itinerario de los viajes registrados (función de flecha)
const mostrarItinerario = () => {
    for (const viaje of destinos) {
        console.log(`Destino: ${viaje.destino}`);
        console.log(`Fecha: ${viaje.fecha}`);
        console.log(`Transporte: ${viaje.transporte}`);
        console.log(`Costo: $${viaje.costo}`);
        console.log("---------------------------");
    }
};

// Exportar las funciones para que puedan ser usadas en otros módulos
export { registrarDestino, mostrarItinerario };