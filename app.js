// app.js

// Importar las funciones desde el módulo viajes.js
import { registrarDestino, mostrarItinerario } from './viajes.js';

// Iniciar la aplicación
const iniciarApp = () => {
    // Ejemplo de cómo registrar destinos
    registrarDestino("Paris", "2024-06-15", "Avión");
    registrarDestino("Londres", "2024-07-01", "Tren");
    registrarDestino("Tokyo", "2024-08-10", "Avión"); // Nuevo registro
    registrarDestino("Roma", "2024-09-05", "Autobús"); // Nuevo registro

    // Mostrar el itinerario de los viajes
    mostrarItinerario();
};

// Ejecutar la aplicación
iniciarApp();