# Guillermo Lucio Morales 
## Matricula: 124303007
## Lic. Ingeneria En sistemas Computacionales 
## Fecha: 28 de Octubre de 2025
# Explicación
----------------------------------------------------------------------------------------------------------------------------------
- Explicacion del Funcionamiento 
    - El corazón de React sigue siendo el mismo, pero el mecanismo de creación de la UI es diferente:
    Virtual DOM (VDOM): React mantiene una representación en memoria de los elementos de la UI.  Cuando los datos cambian, React compara el nuevo VDOM con el anterior (proceso de diffing) y solo actualiza las partes mínimas necesarias del DOM real, optimizando el rendimiento.
    Creación de Elementos: El código no usa etiquetas HTML dentro de JavaScript. En su lugar, se usa la función React.createElement(type, props, children) para crear objetos que describen los elementos de la UI.
    Componentes: Son funciones o clases de JavaScript que reciben props y manejan su state, y cuyo método render() debe devolver una llamada a React.createElement().
    Flujo de Datos: El flujo es unidireccional (de padre a hijo), garantizando predictibilidad en el manejo del estado.
- Modelo a usar 
    - Modelo-Vista-Controlador (MVC)
    ​El patrón MVC se superpone al patrón de Componentes.
    Flujo de Datos MVC: Vista (Componente React) detecta una acción del usuario (ej. un clic).
​    Llama a una función (Handler)          proporcionada por el  Controlador.
    ​El Controlador determina la acción necesaria.
​   El Controlador interactúa con el Modelo (ej. Model.fetchUsers()).
​   El Modelo devuelve los datos al Controlador.
​   El Controlador actualiza el state de React.
    ​React (la Vista) se re-renderiza con los nuevos datos.
 
- Tecnologias de desarrolo
    - Tecnologías de Desarrollo
​Las tecnologías se enfocan en JavaScript puro y la infraestructura para manejar las tres capas de MVC:
 
Tecnología Categoría de TI Función Específica
JavaScript (ES6+) Software/Lenguaje Lenguaje para toda la lógica, el renderizado (con createElement) y las clases de Modelo/Controlador.
React/ReactDOM Software/Framework Biblioteca que implementa la Vista (V) y el VDOM.
Axios / Fetch API Software/Redes Utilizados dentro de la capa Modelo (M) para gestionar las peticiones HTTP a la API.
Node.js y npm/yarn Software/Entorno Entorno de ejecución y gestión de dependencias para el desarrollo.
React Router Software/Aplicación Maneja el enrutamiento de la aplicación (SPA), integrado con createElement.
Babel Software/Herramienta
 
- Estructura del modelo 
    - .MY-APP/
      - ├── node_modules/
      - ├── public/
      - │   ├── favicon.ico
      - │   ├── index.html
      - │   ├── logo192.png
      - │   ├── logo512.png
      - │   ├── manifest.json
      - │   └── robots.txt
      - ├── src/
      - │   ├── Assets/
      - │   ├── App.css
      - │   ├── App.js
      - │   ├── App.test.js
      - │   ├── index.css
      - │   ├── index.js
      - │   ├── logo.svg
      - │   ├── nos.md
      - │   ├── reportWebVitals.js
      - │   └── setupTests.js
      - ├── .gitignore
      - ├── package-lock.json
      - ├── package.json
      - ├── README.md
      - └── tailwind.config.js