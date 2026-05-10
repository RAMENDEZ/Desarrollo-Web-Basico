document.addEventListener('DOMContentLoaded', () => {
    const juegos = [
        { titulo: 'Elden Ring: Nightreign', categoria: 'Inicio · Multi-plataforma', url: 'index.html' },
        { titulo: 'Clair Obscur: Expedition 33', categoria: 'Inicio · RPG', url: 'index.html' },
        { titulo: 'Ghost of Yōtei', categoria: 'Inicio · Aventura', url: 'index.html' },
        { titulo: 'Avowed', categoria: 'PC · RPG de acción', url: 'pc.html' },
        { titulo: 'Hollow Knight: Silksong', categoria: 'PC · Metroidvania', url: 'pc.html' },
        { titulo: 'Fable', categoria: 'PC · RPG', url: 'pc.html' },
        { titulo: 'Zenless Zone Zero', categoria: 'Android · Acción', url: 'android.html' },
        { titulo: 'Monster Hunter Now', categoria: 'Android · Aventura', url: 'android.html' },
        { titulo: 'Path of Exile Mobile', categoria: 'Android · ARPG', url: 'android.html' },
        { titulo: 'Metal Gear Solid Delta: Snake Eater', categoria: 'Acción · Sigilo', url: 'accion.html' },
        { titulo: 'Ninja Gaiden 4', categoria: 'Acción · Hack & Slash', url: 'accion.html' },
        { titulo: 'Marathon', categoria: 'Acción · Shooter', url: 'accion.html' },
        { titulo: 'Astro Bot', categoria: 'Plataformas · Aventura', url: 'plataformas.html' },
        { titulo: 'Ori and the Will of the Wisps II', categoria: 'Plataformas · Indie', url: 'plataformas.html' },
        { titulo: 'Ratchet & Clank: Rift Apart', categoria: 'Plataformas · 3D', url: 'plataformas.html' }
    ];

    const formulariosBusqueda = document.querySelectorAll('.search-wrap');

    const normalizarTexto = (texto) =>
        texto
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '');

    const cerrarSugerencias = () => {
        document.querySelectorAll('.search-suggestions').forEach((lista) => {
            lista.innerHTML = '';
            lista.classList.remove('show');
        });
    };

    formulariosBusqueda.forEach((formulario) => {
        const input = formulario.querySelector('input[type="text"]');
        const lista = formulario.querySelector('.search-suggestions');

        if (!input || !lista) {
            return;
        }

        const renderizarSugerencias = (valor) => {
            const termino = normalizarTexto(valor.trim());
            lista.innerHTML = '';
            lista.classList.remove('show');

            if (!termino) {
                return;
            }

            const resultados = juegos
                .filter((juego) => {
                    const titulo = normalizarTexto(juego.titulo);
                    const categoria = normalizarTexto(juego.categoria);
                    return titulo.includes(termino) || categoria.includes(termino);
                })
                .slice(0, 6);

            if (!resultados.length) {
                const vacio = document.createElement('li');
                vacio.className = 'search-empty';
                vacio.textContent = 'No se encontraron videojuegos';
                lista.appendChild(vacio);
                lista.classList.add('show');
                return;
            }

            resultados.forEach((juego) => {
                const item = document.createElement('li');
                const titulo = document.createElement('span');
                const detalle = document.createElement('small');

                titulo.textContent = juego.titulo;
                detalle.textContent = juego.categoria;

                item.appendChild(titulo);
                item.appendChild(detalle);

                item.addEventListener('click', () => {
                    window.location.href = juego.url;
                });

                lista.appendChild(item);
            });

            lista.classList.add('show');
        };

        input.addEventListener('input', () => {
            renderizarSugerencias(input.value);
        });

        input.addEventListener('focus', () => {
            if (input.value.trim()) {
                renderizarSugerencias(input.value);
            }
        });

        formulario.addEventListener('submit', (evento) => {
            evento.preventDefault();

            const termino = normalizarTexto(input.value.trim());
            if (!termino) {
                cerrarSugerencias();
                return;
            }

            const primerResultado = juegos.find((juego) => {
                const titulo = normalizarTexto(juego.titulo);
                const categoria = normalizarTexto(juego.categoria);
                return titulo.includes(termino) || categoria.includes(termino);
            });

            if (primerResultado) {
                window.location.href = primerResultado.url;
            } else {
                renderizarSugerencias(input.value);
            }
        });
    });

    document.addEventListener('click', (evento) => {
        if (!evento.target.closest('.search-wrap')) {
            cerrarSugerencias();
        }
    });

    const actualizarMiniClima = () => {
        const tarjetas = document.querySelectorAll('.header-mini-card');

        if (!tarjetas.length) {
            return;
        }

        const ahora = new Date();
        const hora = ahora.toLocaleTimeString('es-ES', {
            hour: '2-digit',
            minute: '2-digit'
        });
        const fecha = ahora.toLocaleDateString('es-ES', {
            weekday: 'short',
            day: '2-digit',
            month: '2-digit'
        }).replace(',', '').replace('.', '').toUpperCase();

        const horaActual = ahora.getHours();
        let clima = 'Soleado';
        let icono = '☀️';
        let temperatura = '29°C';

        if (horaActual < 6) {
            clima = 'Noche fresca';
            icono = '🌙';
            temperatura = '21°C';
        } else if (horaActual < 12) {
            clima = 'Templado';
            icono = '🌤️';
            temperatura = '24°C';
        } else if (horaActual < 18) {
            clima = 'Soleado';
            icono = '☀️';
            temperatura = '29°C';
        } else {
            clima = 'Brisa suave';
            icono = '⛅';
            temperatura = '26°C';
        }

        tarjetas.forEach((tarjeta) => {
            const etiquetaClima = tarjeta.querySelector('[data-weather-label]');
            const iconoClima = tarjeta.querySelector('.mini-weather-icon');
            const temp = tarjeta.querySelector('[data-temp]');
            const time = tarjeta.querySelector('[data-time]');
            const date = tarjeta.querySelector('[data-date]');

            if (etiquetaClima) etiquetaClima.textContent = clima;
            if (iconoClima) iconoClima.textContent = icono;
            if (temp) temp.textContent = temperatura;
            if (time) time.textContent = hora;
            if (date) date.textContent = fecha;
        });
    };

    actualizarMiniClima();
    setInterval(actualizarMiniClima, 60000);
});