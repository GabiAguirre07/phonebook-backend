const {
  MENSAJE_ERROR_SIN_JSON,
  MENSAJE_ERROR_ID_INVALIDO,
  MENSAJE_ERROR_SIN_NOMBRE,
  MENSAJE_ERROR_SIN_NUMERO,
  MENSAJE_SIN_REGISTROS,
  OPERACION_CREAR,
  OPERACION_ELIMINAR,
  OPERACION_OBTENER,
  mensajeCantidadPersonas,
  mensajeErrorCompleto,
  mensajeErrorNombreRepetido,
  mensajeErrorPersonaNoEncontrada,
  mensajeRespuestaConFecha,
} = require("./utilidades/mensajes");

const {
  esNombreRepetido,
  obtenerIdValido,
  generarIdUnico,
} = require("./utilidades/personas");

const cors = require("cors");
const morgan = require("morgan");
const express = require("express");

const app = express();

app.use(cors());

morgan.token("datos-solicitud", (request) => JSON.stringify(request.body));
app.use(
  morgan(
    ":method :url :status :res[content-length] - :response-time ms :datos-solicitud",
  ),
);

app.use(express.static("dist"));

app.use(express.json());

let personas = [
  {
    id: 1,
    nombre: "Arto Hellas",
    numero: "040-123456",
  },
  {
    id: 2,
    nombre: "Ada Lovelace",
    numero: "39-44-5323523",
  },
  {
    id: 3,
    nombre: "Dan Abramov",
    numero: "12-43-234345",
  },
  {
    id: 4,
    nombre: "Mary Poppendieck",
    numero: "39-23-6423122",
  },
];

const responderNoEncontrado = (response, mensaje) =>
  response.status(404).json({ error: mensaje });
const responderSolicitudInvalida = (response, mensaje) =>
  response.status(400).json({ error: mensaje });

app.get("/api/persons", (request, response) => {
  response.json(personas);
});

app.get("/info", (request, response) => {
  const cantidadPersonas = personas.length;
  const fechaSolicitud = new Date();

  if (cantidadPersonas === 0)
    return response.send(
      mensajeRespuestaConFecha(MENSAJE_SIN_REGISTROS, fechaSolicitud),
    );

  response.send(
    mensajeRespuestaConFecha(
      mensajeCantidadPersonas(cantidadPersonas),
      fechaSolicitud,
    ),
  );
});

app.get("/api/persons/:id", (request, response) => {
  const id = obtenerIdValido(request.params.id);
  if (id === null)
    return responderSolicitudInvalida(
      response,
      mensajeErrorCompleto(OPERACION_OBTENER, MENSAJE_ERROR_ID_INVALIDO),
    );

  const persona = personas.find((p) => p.id === id);
  if (!persona)
    return responderNoEncontrado(
      response,
      mensajeErrorCompleto(
        OPERACION_OBTENER,
        mensajeErrorPersonaNoEncontrada(id),
      ),
    );

  response.json(persona);
});

app.delete("/api/persons/:id", (request, response) => {
  const id = obtenerIdValido(request.params.id);
  if (id === null)
    return responderSolicitudInvalida(
      response,
      mensajeErrorCompleto(OPERACION_ELIMINAR, MENSAJE_ERROR_ID_INVALIDO),
    );

  const existePersona = personas.some((p) => p.id === id);
  if (!existePersona)
    return responderNoEncontrado(
      response,
      mensajeErrorCompleto(
        OPERACION_ELIMINAR,
        mensajeErrorPersonaNoEncontrada(id),
      ),
    );

  personas = personas.filter((p) => p.id !== id);

  response.status(204).end();
});

app.post("/api/persons", (request, response) => {
  const datosPersona = request.body;
  if (!datosPersona)
    return responderSolicitudInvalida(
      response,
      mensajeErrorCompleto(OPERACION_CREAR, MENSAJE_ERROR_SIN_JSON),
    );

  const { nombre, numero } = datosPersona;

  if (!nombre)
    return responderSolicitudInvalida(
      response,
      mensajeErrorCompleto(OPERACION_CREAR, MENSAJE_ERROR_SIN_NOMBRE),
    );

  if (!numero)
    return responderSolicitudInvalida(
      response,
      mensajeErrorCompleto(OPERACION_CREAR, MENSAJE_ERROR_SIN_NUMERO),
    );

  if (esNombreRepetido(personas, nombre))
    return responderSolicitudInvalida(
      response,
      mensajeErrorCompleto(OPERACION_CREAR, mensajeErrorNombreRepetido(nombre)),
    );

  const nuevaPersona = {
    id: generarIdUnico(personas),
    nombre,
    numero,
  };
  personas = personas.concat(nuevaPersona);

  response.status(201).json(nuevaPersona);
});

const PUERTO = process.env.PORT || 3001;
app.listen(PUERTO, (error) => {
  if (error) return console.error(error);
  console.log(`Servidor corriendo en el puerto ${PUERTO}`);
});
