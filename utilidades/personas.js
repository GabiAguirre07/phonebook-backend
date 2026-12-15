const RANGO_MAXIMO_ID_ALEATORIO = 1000000;

const generarIdUnico = (personas) => {
  const id = Math.floor(Math.random() * RANGO_MAXIMO_ID_ALEATORIO);

  if (personas.some((p) => p.id === id)) return generarIdUnico(personas);

  return id;
};

const obtenerIdValido = (texto) => {
  const idNumerico = Number(texto);
  if (!Number.isInteger(idNumerico)) return null;
  return idNumerico;
};

const esNombreRepetido = (personas, nombre) =>
  personas.some((p) => p.nombre === nombre);

module.exports = { generarIdUnico, obtenerIdValido, esNombreRepetido };
