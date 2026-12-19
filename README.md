
# 🎄 Enciende el Árbol

Juego de memoria con temática navideña desarrollado con HTML, CSS y JavaScript. Consiste en memorizar el orden en el que se encienden las bolas del árbol de Navidad y repetir la misma secuencia. Es parecido al clásico juego de «Simón dice».

## Cómo ejecutar el proyecto

No es necesario instalar ningún programa adicional.

1. Descarga o clona el repositorio desde GitHub:

   ```bash
   git clone https://github.com/robeprom/enciende-el-arbol.git
   ```

2. Abre la carpeta del proyecto.
3. Ejecuta el archivo `index.html` en un navegador como Chrome, Firefox o Edge.

## Cómo se juega

1. Pulsa el botón **Empezar** para iniciar la partida.
2. Observa las bolas del árbol y memoriza el orden en el que se encienden.
3. Cuando aparezca el mensaje **«¡Tu turno!»**, pulsa las bolas siguiendo el mismo orden.
4. Si aciertas, pasarás al siguiente nivel y se añadirá una luz más a la secuencia.
5. Si te equivocas, el árbol temblará y terminará la partida.
6. Tu récord se guarda automáticamente en el navegador para que puedas intentar superarlo en otra partida.

## Estructura del proyecto

El proyecto está organizado en los siguientes archivos:

```text
enciende-el-arbol/
│
├── index.html    → Estructura de la página
├── style.css     → Estilos y animaciones
├── script.js     → Funcionamiento del juego
└── README.md     → Información del proyecto
```

## CSS utilizado

Para diseñar la página y crear los diferentes efectos he utilizado:

- **Variables CSS (`:root`):** para definir los colores, las medidas y otros estilos.
- **Flexbox:** para organizar los elementos de la página y colocar el árbol junto al panel.
- **Grid:** para distribuir las seis bolas dentro del árbol, utilizando cinco columnas y tres filas.
- **Animaciones (`@keyframes`):** para crear diferentes efectos:
  - `caer`: hace que los copos de nieve caigan por la pantalla.
  - `parpadeo`: hace que la estrella brille y se mueva.
  - `brillo`: crea el efecto de encendido de las bolas.
  - `aparecer`: hace que los mensajes aparezcan desde abajo.
  - `temblor`: hace que el árbol tiemble cuando se falla.
- **Transiciones:** para añadir efectos al pasar el ratón por encima de las bolas y del botón.
- **clip-path:** para dar forma triangular a la parte verde del árbol.

## Uso de IA

Para realizar este proyecto he utilizado **Claude**, el asistente de inteligencia artificial de Anthropic. Me ha ayudado a elegir la idea del juego y a generar el código JavaScript.

Después he revisado el código, he probado el juego en el navegador y he comprobado cómo funciona cada una de sus partes.
