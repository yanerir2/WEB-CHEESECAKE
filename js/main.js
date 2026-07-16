document.addEventListener("DOMContentLoaded", function() {
    const contenedor = document.getElementById("contenedor-noticias");
    
    // Verificación de seguridad: si no estamos en la página que tiene el contenedor, no hacemos nada
    if (!contenedor) return;

    // Usamos una ruta absoluta desde la raíz para asegurar que siempre encuentre el JSON
    fetch('./noticias.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('No se pudo cargar el archivo noticias.json');
            }
            return response.json();
        })
        .then(datos => {
            contenedor.innerHTML = ""; 
            
            datos.forEach(noticia => {
                const article = document.createElement("article");
                article.className = "tarjeta-noticia";
                article.innerHTML = `
                    <img src="${noticia.imagen}" alt="${noticia.titulo}">
                    <h3>${noticia.titulo}</h3>
                    <p>${noticia.descripcion}</p>
                `;
                contenedor.appendChild(article);
            });
        })
        .catch(error => {
            console.error("ERROR:", error);
            contenedor.innerHTML = "<p>No hay noticias disponibles en este momento.</p>";
        });
});