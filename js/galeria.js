document.addEventListener('DOMContentLoaded', () => {
    const contenedor = document.getElementById('galeria-contenedor');
    const modal = document.getElementById('modal');
    const imagenModal = document.getElementById('imagen-ampliada');
    const botonCerrar = document.querySelector('.cerrar');

    const imagenes = [
        '../images/cheesecake-lotus.jpg',
        '../images/cheesecake-tradicional.jpg',
        '../images/cheesecake-oreo.jpg',
        '../images/cheesecake-galleta.jpg',
        '../images/cheesecake-maracuya.jpg',
        '../images/cheesecake-limon-arandanos.jpg',
        '../images/cheesecake-chocolate.jpg'
    ];

    // Inyección dinámica de imágenes
    imagenes.forEach(src => {
        const img = document.createElement('img');
        img.src = src;
        img.alt = "Cheesecake artesanal de Cheesecake Mania";
        img.classList.add('galeria-img'); // Clase para estilos CSS
        contenedor.appendChild(img);
    });

    // Función para abrir el modal
    if (contenedor) {
        contenedor.addEventListener('click', (e) => {
            if (e.target.tagName === 'IMG') {
                modal.style.display = "flex"; // Usamos flex para centrar
                imagenModal.src = e.target.src;
            }
        });
    }

    // Función para cerrar el modal
    if (botonCerrar) {
        botonCerrar.onclick = () => { modal.style.display = "none"; };
    }
    
    window.onclick = (e) => { 
        if (e.target == modal) modal.style.display = "none"; 
    };
});