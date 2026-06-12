# Pokedex AJAX con PokeAPI

## Que se entrega

- `index.html`: estructura de la interfaz.
- `css/styles.css`: estilos visuales y diseno responsive.
- `js/app.js`: logica, eventos y consumo de la API con AJAX.

## Paso a paso del funcionamiento

1. El HTML crea las zonas principales: encabezado, buscador, botones destacados y tarjeta de resultados.
2. El CSS da el diseno visual: colores, grillas, tarjeta del Pokemon, barras de estadisticas y adaptacion a celular.
3. El JavaScript escucha el formulario de busqueda y los botones destacados.
4. Cuando el usuario busca un Pokemon, se llama a `searchPokemon()`.
5. Esa funcion usa `ajaxRequest()`, que contiene `XMLHttpRequest`, la forma clasica de hacer AJAX.
6. AJAX consulta este endpoint de PokeAPI:

   ```text
   https://pokeapi.co/api/v2/pokemon/nombre-o-numero
   ```

7. Si la API responde bien, `renderPokemon()` publica los datos en la interfaz.
8. Si hay error, se muestra un mensaje para que el usuario corrija la busqueda.

## Como probar

Opcion recomendada:

1. Descomprime el ZIP.
2. Entra a la carpeta del proyecto.
3. Haz doble clic en `INICIAR_PAGINA.bat`.
4. Se abrira la pagina en:

   ```text
   http://localhost:5500
   ```

Opcion rapida:

Abre `index.html` en un navegador moderno.

Importante: no debes abrir directamente `https://pokeapi.co/api/v2/pokemon/nombre-o-numero`, porque esa direccion es solo el endpoint de la API. La pagina del trabajo es `index.html`.

## Donde esta AJAX

La funcion principal exigida esta en `js/app.js`:

```javascript
function ajaxRequest(url, callback) {
  const xhr = new XMLHttpRequest();

  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4) {
      if (xhr.status >= 200 && xhr.status < 300) {
        callback(null, JSON.parse(xhr.responseText));
      } else {
        callback("No se pudo obtener la informacion solicitada.");
      }
    }
  };

  xhr.open("GET", url, true);
  xhr.send();
}
```

## Datos publicados desde la API

- Nombre del Pokemon.
- Numero de Pokedex.
- Imagen oficial.
- Tipos.
- Altura.
- Peso.
- Experiencia base.
- Habilidades.
- Estadisticas principales.
