const express = require("express");
const app = express();

//función que simula el proceso Síncrono

function esperarSincrono(ms) {
    const inicio = Date.now();
    //bucle "ocupado" hasta alcanzar el tiempo solicitado
    while (Date.now() - inicio < ms) {
        //no hacemos nada; solo consumimos CPU
    }
}

//función que simula el proceso Asíncrono
function esperarAsincrono(ms) {
    return new Promise((resolver) => {
        setTimeout(() => resolver(), ms);
    });
}

//HTTP
//PETECIONES GET, POST, PUT, DELETE

//GET: http://localhost:3000
app.get("/", (req, res) => {
    res.send("Hola Mundo")
})

//API que llama a la función esperarsincrona
//GET: http://localhost:3000/sincrona?ms=2000
app.get("/sincrona", (req, res) => {
    //leemos el tiempo en ms desde la query; si no envian; usamos 2000ms
    const ms = Number(req.query.ms ?? 2000);
    const t0 = Date.now(ms);
    esperarSincrono(ms); //BLOQUEO
    const transcurrido = Date.now() - t0;
    res.json({
        endpoint: "/sincrona",
        descripcion: "Simulacion SINCRONA: bloquea el servidor el tiempo indicado en la solicitud",
        solicitado_ms: ms,
        transcurrido_ms: transcurrido,
        nota: "Mientras esto se ejecuta, otras peticiones deben esperar, Prueba llamar  en otra pestaña del navegador",
    });
});


//API que llama a la función esperarAsincrona}
//GET: http://localhost:3000/asincrona?ms=2000
app.get("/asincrona", async (req, res) => {
    const ms = Number(req.query.ms ?? 2000);
    const t0 = Date.now(ms);
    await esperarAsincrono(ms); //NO BLOQUEA
    const transcurrido = Date.now() - t0;
    res.json({
        endpoint: "/asincrona",
        descripcion: "Simulacion ASINCRONA: no bloquea el servidor mientras espera",
        solicitado_ms: ms,
        transcurrido_ms: transcurrido,
        nota: "Mientras esto se ejecuta, otras peticiones pueden ser atendidas",
    });
});


//declaramos un puerto de ejecucion o escucha
const PORT = 3000

app.listen(PORT, () => {
    console.log('Servidor corriendo en http://localhost:${PORT}')
})