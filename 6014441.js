let canvas = document.getElementById("c");

// Obtiene el contexto de dibujo 2D del canvas
let ctx = canvas.getContext("2d");

// Variable donde se guarda el algoritmo seleccionado
// Por defecto empieza en DDA
let algoritmo = "DDA";

// Función que cambia el algoritmo cuando se presiona un botón
function setAlgo(a){

    // Guarda el algoritmo elegido (DDA o Bresenham)
    algoritmo = a;

    // Muestra en pantalla cuál algoritmo está activo
    document.getElementById("info").innerText = "Algoritmo: " + a;
}

// Función para limpiar el canvas
function limpiar(){

    // clearRect borra un rectángulo del canvas
    // (0,0) es la esquina superior izquierda
    // canvas.width y canvas.height cubren todo el lienzo
    ctx.clearRect(0,0,canvas.width,canvas.height);
}

// Función principal que dibuja el triángulo
function dibujar(){

    // Obtiene las coordenadas del punto 1 desde los inputs del HTML
    let x1 = parseInt(document.getElementById("x1").value);
    let y1 = parseInt(document.getElementById("y1").value);

    // Obtiene las coordenadas del punto 2
    let x2 = parseInt(document.getElementById("x2").value);
    let y2 = parseInt(document.getElementById("y2").value);

    // Obtiene las coordenadas del punto 3
    let x3 = parseInt(document.getElementById("x3").value);
    let y3 = parseInt(document.getElementById("y3").value);

    // Obtiene el grosor del píxel que se dibujará
    let grosor = parseInt(document.getElementById("grosor").value);

    // Dibuja las tres líneas del triángulo usando drawLine
    drawLine(x1,y1,x2,y2,grosor,algoritmo);
    drawLine(x2,y2,x3,y3,grosor,algoritmo);
    drawLine(x3,y3,x1,y1,grosor,algoritmo);
}

// Función que dibuja un punto en el canvas
// ctx representa el canvas, x e y son las coordenadas del punto y size su tamaño
function drawPoint(ctx, x, y, size) {
    ctx.fillRect(x - size/2, y - size/2, size, size);
}

// Función que convierte coordenadas del canvas a coordenadas cartesianas
// p1 es un array de 2 elementos x, y respectivamente y height el alto del canvas
function canvasToCartesian(p1, height) {
    return [p1[0], height - p1[1]];
}

// Función que dibuja una línea usando el algoritmo especificado
// Implementa las operaciones comunes entre DDA y Bresenham
// y luego llama a las funciones drawDDA o drawBresenham, según corresponda
function drawLine(x1, y1, x2, y2, size, method) {
    // Determina qué algoritmo usar según el método especificado
    if (method === "DDA") {
        drawDDA(x1, y1, x2, y2, size);
    } else if (method === "Bresenham") {
        drawBresenham(x1, y1, x2, y2, size);
    }
}

// Algoritmo DDA 
function drawDDA(x1, y1, x2, y2, size){

    // Diferencia en X
    let dx = x2 - x1;

    // Diferencia en Y
    let dy = y2 - y1;

    // Número de pasos necesarios para dibujar la línea
    // Se toma el mayor entre dx y dy
    let pasos = Math.max(Math.abs(dx),Math.abs(dy));

    // Incremento en X por cada paso
    let xinc = dx/pasos;

    // Incremento en Y por cada paso
    let yinc = dy/pasos;

    // Se empieza desde el punto inicial
    let x = x1;
    let y = y1;

    // Bucle que dibuja todos los puntos de la línea
    for(let i=0;i<=pasos;i++){

        // Dibuja el punto usando drawPoint
        drawPoint(ctx, Math.round(x), Math.round(y), size);

        // Se mueve al siguiente punto
        x += xinc;
        y += yinc;
    }
}

// Algoritmo de Bresenham para dibujar líneas
function drawBresenham(x1, y1, x2, y2, size){

    // Diferencia absoluta en X
    let dx = Math.abs(x2-x1);

    // Diferencia absoluta en Y
    let dy = Math.abs(y2-y1);

    // Dirección del movimiento en X
    // Si x1<x2 avanza +1, si no -1
    let sx = (x1<x2)?1:-1;

    // Dirección del movimiento en Y
    let sy = (y1<y2)?1:-1;

    // Variable de error usada por el algoritmo
    let err = dx-dy;

    // Bucle infinito que se rompe cuando llega al punto final
    while(true){

        // Dibuja el punto actual usando drawPoint
        drawPoint(ctx, x1, y1, size);

        // Si ya llegó al punto final termina
        if(x1===x2 && y1===y2) break;

        // Se duplica el error para las decisiones
        let e2 = 2*err;

        // Ajuste en X
        if(e2>-dy){
            err -= dy;
            x1 += sx;
        }

        // Ajuste en Y
        if(e2<dx){
            err += dx;
            y1 += sy;
        }
    }
}

// Función legacy que mantiene compatibilidad con código existente
// Función que dibuja un "pixel" en el canvas (deprecated, usar drawPoint)
function pixel(x,y,g){
    // fillRect dibuja un rectángulo
    // x,y → posición
    // g,g → ancho y alto (grosor)
    ctx.fillRect(x,y,g,g);
}

// Función legacy para DDA (deprecated, usar drawDDA)
function dda(x1,y1,x2,y2,g){
    drawDDA(x1, y1, x2, y2, g);
}

// Función legacy para Bresenham (deprecated, usar drawBresenham)
function bresenham(x1,y1,x2,y2,g){
    drawBresenham(x1, y1, x2, y2, g);
}
