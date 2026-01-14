console.log('script-dom.js inicializado')

window.addEventListener('DOMContentLoaded', () => {

    const image = document.getElementById('imagen1')
    if (image) {
        image.style.display = 'none'
    }

    const title = document.getElementById('titulo')
    if (title) {
        title.style.color = 'red'
    }

    const paragraph1 = document.querySelector('.subtitulo.parrafo')
    if (paragraph1) {
        paragraph1.style.color = 'blue'
    }

    const boton = document.querySelector('#cambiar_color');
    const fondo = document.getElementById('fondo-verde');
  
    if (!boton || !fondo) {
        console.warn('No se encontraron elementos: #cambiar_color o #fondo-verde');
        return;
    }

    boton.addEventListener('click', () => {
        fondo.classList.toggle('activo');
    });

})

console.log('script-dom.js finalizado')
