# Agenda telefónica - Backend

Backend de la agenda telefónica del curso [Full Stack Open](https://fullstackopen.com/es/) (Universidad de Helsinki), parte 3.

## Aplicación desplegada

https://phonebook-backend-gabriel.onrender.com/api/persons

> Está en el plan gratis de Render: si no recibe pedidos durante 15 minutos se apaga, y el primer acceso puede tardar cerca de un minuto. Los datos están en memoria, así que se reinician cada vez que el servicio se reinicia.

## Endpoints

| Método | Ruta               | Descripción                           |
| ------ | ------------------ | ------------------------------------- |
| GET    | `/api/persons`     | Lista todas las personas              |
| GET    | `/api/persons/:id` | Obtiene una persona por id            |
| POST   | `/api/persons`     | Crea una persona (`nombre`, `numero`) |
| DELETE | `/api/persons/:id` | Elimina una persona                   |
| GET    | `/info`            | Cantidad de personas y fecha actual   |

## Tecnologías

- Node.js + Express
- morgan (logs de pedidos)
- cors

## Ejecutar en local

```bash
npm install
npm run dev
```

El servidor queda en `http://localhost:3001`. En la carpeta `requests/` hay pedidos de prueba para la extensión REST Client de VS Code.
