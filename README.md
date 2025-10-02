### Escuela Colombiana de Ingeniería
### Arquiecturas de Software

## Construción de un cliente 'grueso' con un API REST, HTML5, Javascript y CSS3. Parte I.

### Trabajo individual o en parejas. A quienes tuvieron malos resultados en el parcial anterior se les recomienda hacerlo individualmente.

![](img/mock.png)

* Al oprimir 'Get blueprints', consulta los planos del usuario dado en el formulario. Por ahora, si la consulta genera un error, sencillamente no se mostrará nada.
* Al hacer una consulta exitosa, se debe mostrar un mensaje que incluya el nombre del autor, y una tabla con: el nombre de cada plano de autor, el número de puntos del mismo, y un botón para abrirlo. Al final, se debe mostrar el total de puntos de todos los planos (suponga, por ejemplo, que la aplicación tienen un modelo de pago que requiere dicha información).
* Al seleccionar uno de los planos, se debe mostrar el dibujo del mismo. Por ahora, el dibujo será simplemente una secuencia de segmentos de recta realizada en el mismo orden en el que vengan los puntos.


## Ajustes Backend

1. Partimos de la base del proyecto anterior, donde ya teníamos implementado el API REST de planos.
2. Nos dimos cuenta de que necesitábamos incluir dependencias de webjars para usar jQuery y Bootstrap de manera local.
Resolvimos agregando en el `pom.xml` las siguientes dependencias: 

    ```xml
    <dependency>
        <groupId>org.webjars</groupId>
        <artifactId>webjars-locator</artifactId>
    </dependency>

    <dependency>
        <groupId>org.webjars</groupId>
        <artifactId>bootstrap</artifactId>
        <version>3.3.7</version>
    </dependency>

    <dependency>
        <groupId>org.webjars</groupId>
        <artifactId>jquery</artifactId>
        <version>3.1.0</version>
    </dependency>                

    ```

## Front-End - Vistas

1. Creamos el directorio estático en la ruta de Spring Boot:

    ```
    src/main/resources/static
    ```

2. Dentro de este directorio elaboramos la página index.html, con los siguientes elementos básicos:

- Campo de entrada para el autor.

- Botón para consultar planos (`Get blueprints`).

- Div para mostrar el autor.

- Tabla para listar los planos.

- Div para el total de puntos.

- Canvas para graficar.

- Botón extra para alternar entre `apimock` y `apiclient`.

3. En el <head> agregamos referencias a jQuery, Bootstrap y CSS.
    ```html
    <head>
        <title>Blueprints</title>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">

        <script src="/webjars/jquery/jquery.min.js"></script>
        <script src="/webjars/bootstrap/3.3.7/js/bootstrap.min.js"></script>
        <link rel="stylesheet"
          href="/webjars/bootstrap/3.3.7/css/bootstrap.min.css" />
    </head>
    ```


4. Subimos la aplicación y verificamos accesibilidad en http://localhost:8080/index.html.

![alt text](/img/image.png)

![alt text](/img/image-1.png)
## Front-End - Lógica

1. Creamos el módulo `app.js` siguiendo el patrón módulo.
Definimos estados privados: autor actual y listado de planos.

2. Copiamos `apimock.js` y agregamos planos adicionales para pruebas.

3. Importamos ambos módulos en `index.html`:

    ```html
    <script src="js/apimock.js"></script>
    <script src="js/app.js"></script>
    ```
4. Hicimos que el modulo de antes mantenga de forma privada:
- El nombre del autor, para ello agregamos la linea de codigo:

    var selectedAuthor = null;

- El listado de nombre y tamaño de los planos del autor seleccionado. Es decir, una lista objetos, donde cada objeto tendrá dos propiedades: nombre de plano, y número de puntos del plano.

Para lograr esto, creamos la variable `blueprintsInfo` y agregamos la función privada `updateBlueprintsInfo`, 
Junto con una operación pública que permita cambiar el nombre del autor actualmente seleccionado.
Para lograr una función publica que haga esto, la agregamos en el return, ya que solo las funciones y variables expuestas en este espacio pueden ser accedidas desde fuera del módulo:

    return {
        getBlueprintsByAuthor:function(authname,callback){
            callback(
                mockdata[authname]
            );
        },
        getBlueprintsByNameAndAuthor:function(authname,bpname,callback){
            callback(
                mockdata[authname].find(function(e){return e.name===bpname})
            );
        }
    }

5. Implementamos la operación getBlueprintsByAuthor en app.js:
- Usamos `map` para generar objetos con nombre y puntos.

- Con otro `map`, agregamos filas <tr> dinámicamente.

- Con `reduce`, calculamos puntos totales y actualizamos el DOM.

![alt text](/img/image-2.png)

6. Asociamos la operación al botón de consulta.

7. Probamos la aplicación y confirmamos que funcionaba.

## Para la próxima semana

Agregamos un `<canvas>` al **HTML**, con un identificador único (`myCanvas`), dimensiones de **500x300** y un borde simple.  
Nos aseguramos de que no ocupara demasiado espacio, dejando margen para la tabla y los botones.

![alt text](/img/image-3.png)

---

En **app.js** implementamos la operación pública `drawBlueprint(author, bpname)`.  
Esta recibe el autor y el nombre del plano, consulta los puntos usando `getBlueprintsByNameAndAuthor` (de **apimock.js**) y, mediante un callback:

- Traza consecutivamente segmentos de recta en el **canvas** usando `CanvasRenderingContext2D` (`beginPath`, `moveTo`, `lineTo`, `stroke`).  
- Limpia el canvas antes de dibujar cada nuevo plano.  
- Actualiza dinámicamente el campo del DOM que muestra el nombre del plano actual en la parte superior del canvas.  

![alt text](/img/image-4.png)

---

Modificamos la tabla generada en `updateBlueprintsInfo()` para incluir en la última columna un botón **“Draw”** en cada fila.  

- Asociamos al evento **click** de cada botón una llamada a `app.drawBlueprint`, pasando como parámetros el autor y el nombre del plano correspondiente.  

![alt text](/img/image-6.png)

---

Probamos el comportamiento completo: ahora la aplicación permite consultar los planos de un autor y graficar en el canvas aquel que seleccionemos de la tabla.  

![alt text](/img/image-5.png)

# Integración con el API REST

Creamos el módulo **apiclient.js**, que implementa las mismas operaciones que **apimock.js**, pero obteniendo datos reales del **API REST** mediante `$.get`.

- **getBlueprintsByAuthor(author, callback)** → consulta todos los planos de un autor.  
- **getBlueprintsByNameAndAuthor(author, bpname, callback)** → consulta un plano específico.  

Modificamos **app.js** para que el módulo usado (**apimock** o **apiclient**) pueda cambiarse con una sola línea de código.  

Para mayor comodidad, agregamos un **botón Bootstrap** que alterna dinámicamente entre ambos módulos, mostrando el estado actual:  
- “**Using: apimock**”  
- “**Using: apiclient**”  

![alt text](/img/image-7.png)

![alt text](/img/image-8.png)

# Mejoras Visuales con Bootstrap

Finalmente, aplicamos **estilos de Bootstrap** para mejorar la apariencia de la aplicación:

- **Botones estilizados** con `btn btn-primary`, `btn btn-success` y `btn btn-warning`.  
- **Tabla** con `table table-striped table-bordered` para mayor legibilidad.  
- **Formularios organizados** con clases como `form-inline` y espaciados `my-3`.  
- **Encabezados y divisiones** usando la **grilla de Bootstrap**, logrando un diseño más cercano al **mock inicial**.  

![alt text](/img/image-9.png)