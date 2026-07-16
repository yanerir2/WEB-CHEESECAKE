document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('formPresupuesto');
    const totalDisplay = document.getElementById('total');

    // 1. Función de cálculo en tiempo real
    const calcularPresupuesto = () => {
        let precioBase = parseFloat(document.getElementById('producto').value) || 0;
        let extras = 0;
        
        document.querySelectorAll('.extra:checked').forEach(cb => {
            extras += parseFloat(cb.value);
        });

        let dias = parseInt(document.getElementById('plazo').value) || 0;
        let total = precioBase + extras;

        // Descuento del 5% si el plazo es mayor a 5 días
        if (dias > 5) {
            total = total * 0.95;
        }

        totalDisplay.textContent = total.toFixed(2);
    };

    // Escuchar cambios: usamos 'input' para que reaccione al instante
    form.querySelectorAll('input, select').forEach(input => {
        input.addEventListener('input', calcularPresupuesto);
    });

    // 2. Validación al enviar
    form.addEventListener('submit', (e) => {
        const nombre = document.getElementById('nombre').value.trim();
        const apellidos = document.getElementById('apellidos').value.trim();
        const telefono = document.getElementById('telefono').value.trim();
        const email = document.getElementById('email').value.trim();
        const privacidad = document.getElementById('privacidad').checked;

        const regexNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{1,15}$/;
        const regexApellidos = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]{1,40}$/;
        const regexTelefono = /^[0-9]{9}$/;
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!regexNombre.test(nombre)) {
            alert("Error: El nombre debe contener solo letras y máximo 15 caracteres.");
            e.preventDefault();
        } else if (!regexApellidos.test(apellidos)) {
            alert("Error: Los apellidos deben contener solo letras y máximo 40 caracteres.");
            e.preventDefault();
        } else if (!regexTelefono.test(telefono)) {
            alert("Error: El teléfono debe tener exactamente 9 dígitos.");
            e.preventDefault();
        } else if (!regexEmail.test(email)) {
            alert("Error: El formato de email no es válido.");
            e.preventDefault();
        } else if (!privacidad) {
            alert("Error: Debes aceptar la política de privacidad.");
            e.preventDefault();
        }
    });

    // 3. Resetear total al limpiar
    form.addEventListener('reset', () => {
        setTimeout(() => { totalDisplay.textContent = '0'; }, 0);
    });
});