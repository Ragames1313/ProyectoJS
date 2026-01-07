//Raúl Martín Rodríguez
//Ej 1
const Nombre = "Libreria libreriosa"
let Gerente = "Raul"
console.log(`mi nombre es ${Gerente} y le doy la bienvenida a= ${Nombre}.`)

//Ej 2
//Libro:
let Titulo = 'El principito'
let Paginas= 67
let Disponible = true
let fechaReimpresión = null
let tomo;

//Imprimir por pantalla titulo y paginas
console.log (typeof Titulo,
typeof Paginas);

//Ej 3
//Creamos el objeto
let LibroDestacado = {
    Titulo: "La cenicienta",
    Autor: "No se",
    Precio: 6.7,
    Stock: true,
    categorias: ['infantil', 'terror', 'aventuras']
}

//Imprimimos el texto
console.log('El libro ' + LibroDestacado["Titulo"] + ' Pertenece a la categoria ' + LibroDestacado["categorias"][0])

//Ejercicio 4
//Creamos los libros
let Libro1 = {
    Titulo: "Caperucita Roja",
    Autor: "Hermanos Grimm",
    Precio: 6.7,
    Stock: true,
    categorias: ['infantil', 'cuento', 'aventuras']
}

let Libro2 = {
    Titulo: "Los Tres Cerditos",
    Autor: "Joseph Jacobs",
    Precio: 5.5,
    Stock: true,
    categorias: ['infantil', 'cuento', 'fantasía']
}

let Libro3 = {
    Titulo: "El Patito Feo",
    Autor: "Hans Christian Andersen",
    Precio: 6.0,
    Stock: false,
    categorias: ['infantil', 'cuento', 'emocional']
}

//Imprimimos los mensajes
let libros = [Libro1, Libro2, Libro3]
console.log('Los libros que tenemos a la venta son =>', [libros])

