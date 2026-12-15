const MENSAJE_SIN_REGISTROS =
  "<p>Aún no se registraron personas en la agenda telefónica</p>";
const MENSAJE_ERROR_ID_INVALIDO = "El id ingresado debe ser un número entero";
const MENSAJE_ERROR_SIN_JSON =
  "Debe enviar los datos de la persona en formato JSON";
const MENSAJE_ERROR_SIN_NOMBRE = "Debe ingresar un nombre";
const MENSAJE_ERROR_SIN_NUMERO = "Debe ingresar un número";

const OPERACION_OBTENER = "obtener a la persona";
const OPERACION_ELIMINAR = "eliminar a la persona";
const OPERACION_CREAR = "crear a la persona";

const mensajeErrorCompleto = (operacion, causa) =>
  `Error al ${operacion}. ${causa}`;

const mensajeErrorNombreRepetido = (nombre) =>
  `${nombre} ya se encuentra en la agenda telefónica`;

const mensajeErrorPersonaNoEncontrada = (id) =>
  `La persona con id: ${id} no se encuentra en la agenda telefónica`;

const mensajeCantidadPersonas = (cantidad) => {
  const palabraPersona = cantidad === 1 ? "persona" : "personas";
  return `<p>La agenda telefónica tiene información de ${cantidad} ${palabraPersona}</p>`;
};

const mensajeFechaSolicitud = (fecha) => `<p>${fecha}</p>`;

const mensajeRespuestaConFecha = (mensaje, fecha) =>
  `<div>${mensaje} ${mensajeFechaSolicitud(fecha)}</div>`;

module.exports = {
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
};
