let recognition;
let isRecognizing = false;

function iniciarReconocimiento() {
  const textoSalida = document.getElementById('textoSalida');

  if (!('webkitSpeechRecognition' in window)) {
    textoSalida.innerText = "Tu navegador no soporta reconocimiento de voz.";
    return;
  }

  recognition = new webkitSpeechRecognition(); // Solo Chrome
  recognition.lang = 'es-ES'; // Idioma en español
  recognition.continuous = true; // Para flujo continuo
  recognition.interimResults = true; // Resultados en tiempo real

  let transcripcionFinal = '';

  recognition.onstart = () => {
    isRecognizing = true;
    textoSalida.innerText = "Escuchando...";
  };

  recognition.onresult = (event) => {
    let transcripcionParcial = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const resultado = event.results[i];
      if (resultado.isFinal) {
        transcripcionFinal += resultado[0].transcript + ' ';
      } else {
        transcripcionParcial += resultado[0].transcript;
      }
    }
    textoSalida.innerText = transcripcionFinal + transcripcionParcial;
  };

  recognition.onerror = (event) => {
    console.error("Error en reconocimiento:", event.error);
    textoSalida.innerText = "Error en reconocimiento: " + event.error;
  };

  recognition.onend = () => {
    isRecognizing = false;
    const textoFinal = transcripcionFinal.trim();
    textoSalida.innerText = textoFinal || "No se detectó voz.";

    // Guardar la nota completa solo si hay texto final
    if (textoFinal) {
      guardarNotaAutomatica(textoFinal);
    }
  };

  recognition.start();

  // Detener automáticamente después de 15 segundos
  setTimeout(() => {
    if (isRecognizing) {
      recognition.stop();
    }
  }, 15000);
}

function guardarNotaBorrador() {
  const texto = document.getElementById('textoSalida').innerText.trim();
  if (!texto || texto === 'Haz clic en el botón para empezar a hablar...' || texto === 'Escuchando...') {
    alert('No hay texto reconocido para guardar.');
    return;
  }

  const notas = JSON.parse(localStorage.getItem('notasGuardadas') || '[]');
  const nuevaNota = {
    id: Date.now(), // id único
    titulo: `Nota ${notas.length + 1}`,
    contenido: texto,
    alineacion: 'left'
  };

  notas.push(nuevaNota);
  localStorage.setItem('notasGuardadas', JSON.stringify(notas));
  mostrarSeccion('notas');
  mostrarNotificacion(); // Llamada para mostrar la notificación
}

function guardarNotaAutomatica(texto) {
  if (!texto || texto.trim() === '') return;

  const notas = JSON.parse(localStorage.getItem('notasGuardadas') || '[]');

  const nuevaNota = {
    id: Date.now(),
    titulo: `Nota ${notas.length + 1}`,
    contenido: texto,
    alineacion: 'left'
  };

  notas.push(nuevaNota);
  localStorage.setItem('notasGuardadas', JSON.stringify(notas));

  // Mostrar notificación
  mostrarNotificacion();

  // Mostrar la sección de notas
  mostrarSeccionNotas();

  // Reiniciar el texto reconocido
  const textoSalida = document.getElementById('textoSalida');
  textoSalida.innerText = "Haz clic en el botón para empezar a hablar...";
}

// apartado de funcionalidades de cada seccion de la interfaz
function ocultarTodasLasSecciones() {
  const secciones = document.querySelectorAll('.seccion');
  secciones.forEach(sec => sec.classList.add('d-none'));
}

function mostrarSeccionReconocimiento() {
  ocultarTodasLasSecciones();
  const seccion = document.getElementById('seccion-reconocimiento');
  if (seccion) {
    seccion.classList.remove('d-none');
  }
}

function mostrarSeccionNotas() {
  ocultarTodasLasSecciones();
  const seccion = document.getElementById('seccion-notas');
  if (seccion) {
    seccion.classList.remove('d-none');
    renderizarNotas();
  }
}

function mostrarSeccionEditar() {
  ocultarTodasLasSecciones();
  const seccion = document.getElementById('editar');
  if (seccion) {
    seccion.classList.remove('d-none');
  }
}

function mostrarSeccionAccesibilidad() {
  ocultarTodasLasSecciones();
  const seccion = document.getElementById('accesibilidad');
  if (seccion) {
    seccion.classList.remove('d-none');
  }
}

function mostrarSeccionLenguaSenas() {
  ocultarTodasLasSecciones();
  const seccion = document.getElementById('seccion-lengua-senas');
  if (seccion) {
    seccion.classList.remove('d-none');
    const textoSalidaSenas = document.getElementById('textoSalidaSenas');
    textoSalidaSenas.innerText = "Esperando conexión del guante...";
  }
}

function mostrarSeccionFunciones() {
  ocultarTodasLasSecciones();
  const seccion = document.getElementById('funciones');
  if (seccion) {
    seccion.classList.remove('d-none');
  }
}

function mostrarSeccionTextoAVoz() {
  ocultarTodasLasSecciones();
  const seccion = document.getElementById('seccion-texto-a-voz');
  if (seccion) {
    seccion.classList.remove('d-none');
  }
}

function mostrarSeccionAyuda() {
  ocultarTodasLasSecciones();
  const seccion = document.getElementById('seccion-ayuda');
  if (seccion) {
    seccion.classList.remove('d-none');
  }
}

// Función editar y generar la lista de notas automatica
function renderizarNotas() {
  const lista = document.getElementById('listaNotas');
  lista.innerHTML = '';

  const notas = JSON.parse(localStorage.getItem('notasGuardadas') || '[]');
  if (notas.length === 0) {
    lista.innerHTML = '<p>No hay notas guardadas.</p>';
    return;
  }

  notas.forEach((nota) => {
    const contenedor = document.createElement('div');
    contenedor.className = 'card mb-3';
    contenedor.innerHTML = `
      <div class="card-header d-flex justify-content-between align-items-center">
        <input type="text" class="form-control form-control-sm w-50" value="${nota.titulo}" onchange="renombrarNota(${nota.id}, this.value)">
        <div class="btn-group">
          <button class="btn btn-outline-primary btn-sm" onclick="alinearNota(${nota.id}, 'left')">🡸</button>
          <button class="btn btn-outline-primary btn-sm" onclick="alinearNota(${nota.id}, 'center')">🡺</button>
          <button class="btn btn-outline-primary btn-sm" onclick="alinearNota(${nota.id}, 'right')">➡</button>
          <button class="btn btn-outline-primary btn-sm" onclick="alinearNota(${nota.id}, 'justify')">≡</button>
          <button class="btn btn-outline-danger btn-sm" onclick="eliminarNota(${nota.id})">🗑</button>
        </div>
      </div>
      <div class="card-body">
        <textarea class="form-control" style="text-align: ${nota.alineacion}" onchange="editarNota(${nota.id}, this.value)" rows="4">${nota.contenido}</textarea>
      </div>
    `;
    lista.appendChild(contenedor);
  });
}

function renombrarNota(id, nuevoTitulo) {
  const notas = JSON.parse(localStorage.getItem('notasGuardadas') || '[]');
  const index = notas.findIndex(n => n.id === id);
  if (index !== -1) {
    notas[index].titulo = nuevoTitulo;
    localStorage.setItem('notasGuardadas', JSON.stringify(notas));
  }
}

function editarNota(id, nuevoContenido) {
  const notas = JSON.parse(localStorage.getItem('notasGuardadas') || '[]');
  const index = notas.findIndex(n => n.id === id);
  if (index !== -1) {
    notas[index].contenido = nuevoContenido;
    localStorage.setItem('notasGuardadas', JSON.stringify(notas));
  }
}

function alinearNota(id, tipo) {
  const notas = JSON.parse(localStorage.getItem('notasGuardadas') || '[]');
  const index = notas.findIndex(n => n.id === id);
  if (index !== -1) {
    notas[index].alineacion = tipo;
    localStorage.setItem('notasGuardadas', JSON.stringify(notas));
    renderizarNotas();
  }
}

function eliminarNota(id) {
  let notas = JSON.parse(localStorage.getItem('notasGuardadas') || '[]');
  notas = notas.filter(n => n.id !== id);
  localStorage.setItem('notasGuardadas', JSON.stringify(notas));
  renderizarNotas();
}

function mostrarNotificacion() {
  const noti = document.getElementById('notificacion');
  noti.style.display = 'block';

  setTimeout(() => {
    noti.style.display = 'none';
  }, 3000); // Oculta después de 3 segundos
}

// Ajustar el tamaño de la imagen (avatar)
function ajustarTamañoImagen(tamaño) {
  const avatar = document.getElementById('avatar');
  avatar.style.width = `${tamaño}px`;
  avatar.style.height = `${tamaño}px`;
}

// Ajustar el tamaño del texto en toda la interfaz
function ajustarTamañoTexto(tamaño) {
  document.body.style.fontSize = `${tamaño}px`;
  localStorage.setItem('tamañoTexto', tamaño);
  mostrarEstado(`Tamaño de texto ajustado a ${tamaño}px`);
}

// Cambiar el color de la interfaz
function cambiarColorInterfaz(color) {
  // Cambiar el color de fondo de los botones
  const botones = document.querySelectorAll('button');
  botones.forEach(boton => {
    boton.style.backgroundColor = color;
    boton.style.color = '#fff'; // Asegurar que el texto sea visible
  });

  // Cambiar el color del texto en toda la interfaz
  const textos = document.querySelectorAll('body, h1, h2, h3, h4, h5, h6, p, label, textarea, select');
  textos.forEach(texto => {
    texto.style.color = color;
  });

  localStorage.setItem('colorInterfaz', color);
}

// Activar/Desactivar el modo de daltonismo
function activarModoDaltonismo(activar) {
  if (activar) {
    document.body.classList.add('modo-daltonismo');
  } else {
    document.body.classList.remove('modo-daltonismo');
  }
}

function ajustarZoom(valor) {
  const zoomValue = document.getElementById('zoomValue');
  zoomValue.innerText = `${valor}%`;

  // Aplicar zoom al body
  document.body.style.zoom = `${valor / 100}`;
}

let tipoVoz = 'femenina'; // Valor predeterminado
let vozActivada = false;

function cambiarTipoVoz(tipo) {
  tipoVoz = tipo;
}

function activarVoz(activar) {
  vozActivada = activar;
}

function anunciarSeccion(seccion) {
  if (!vozActivada) return;

  const mensaje = new SpeechSynthesisUtterance(seccion);
  const vocesDisponibles = speechSynthesis.getVoices();

  // Buscar una voz en español
  const vocesEspanol = vocesDisponibles.filter(voz => voz.lang.startsWith('es'));

  if (vocesEspanol.length > 0) {
    // Seleccionar la voz según el tipo (femenina o masculina)
    if (tipoVoz === 'femenina') {
      mensaje.voice = vocesEspanol.find(voz => voz.name.toLowerCase().includes('female')) || vocesEspanol[0];
    } else {
      mensaje.voice = vocesEspanol.find(voz => voz.name.toLowerCase().includes('male')) || vocesEspanol[1] || vocesEspanol[0];
    }
  }

  // Si no encuentra una voz específica, usar la primera voz en español
  if (!mensaje.voice) {
    mensaje.voice = vocesEspanol[0];
  }

  mensaje.lang = 'es-ES'; // Asegurar que el idioma sea español
  speechSynthesis.speak(mensaje);
}

// Cambia esta IP si tu ESP8266 tiene otra dirección
const GUANTE_IP = "192.168.4.1";

let guanteConectado = false;
let intervaloLecturaGuante = null;

function conectarGuante() {
  const textoSalidaSenas = document.getElementById('textoSalidaSenas');
  if (!textoSalidaSenas) {
    console.error("Elemento 'textoSalidaSenas' no encontrado");
    return;
  }

  // Si ya hay un socket abierto, ciérralo antes de abrir uno nuevo
  if (socket && socket.readyState !== WebSocket.CLOSED) {
    socket.close();
  }

  textoSalidaSenas.innerText = "Conectando al guante...";

  // Crear WebSocket
  socket = new WebSocket("ws://192.168.4.1:81/");

  socket.onopen = () => {
    textoSalidaSenas.innerText = "Guante conectado vía WebSocket.";
  };

  socket.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);
      textoSalidaSenas.innerText =
        `Acelerómetro -> X:${data.ax} Y:${data.ay} Z:${data.az}\n` +
        `Giroscopio -> X:${data.gx} Y:${data.gy} Z:${data.gz}`;
    } catch (e) {
      console.error("Error al interpretar los datos:", e);
    }
  };

  socket.onerror = (err) => {
    console.error("Error WebSocket:", err);
    textoSalidaSenas.innerText = "Error en la conexión WebSocket.";
  };

  socket.onclose = () => {
    textoSalidaSenas.innerText = "Conexión cerrada.";
  };
}

// Esperar a que el DOM esté cargado antes de asignar el botón
document.addEventListener("DOMContentLoaded", () => {
  const boton = document.getElementById("botonConectar");
  if (boton) {
    boton.addEventListener("click", conectarGuante);
  } else {
    console.error("Botón 'botonConectar' no encontrado");
  }
});


function leerMensajeGuante() {
  if (!guanteConectado) return;
  fetch(`http://${GUANTE_IP}/`, { mode: 'cors' })
    .then(response => response.text())
    .then(html => {
      // Extraer el mensaje del HTML recibido
      const match = html.match(/<h2>(.*?)<\/h2>/);
      const mensaje = match ? match[1] : "Sin mensaje";
      document.getElementById('textoSalidaSenas').innerText = mensaje;
    })
    .catch(() => {
      document.getElementById('textoSalidaSenas').innerText = "Error al leer el mensaje del guante.";
    });
}

function mostrarSeccionTextoALenguaSenas() {
  ocultarTodasLasSecciones();
  const seccion = document.getElementById('seccion-texto-lengua-senas');
  if (seccion) {
    seccion.classList.remove('d-none');
  }
}

function interpretarTextoALSM() {
  const texto = document.getElementById('textoEntradaLSM').value.trim();
  const avatar = document.getElementById('avatarLSM');

  if (!texto) {
    avatar.innerHTML = '<p class="text-white">Escribe algo para interpretar...</p>';
    return;
  }

  // Simular interpretación (puedes reemplazar esto con una API real)
  avatar.innerHTML = `<p class="text-white">Interpretando: ${texto}</p>`;
  
  // Aquí podrías agregar lógica para mostrar animaciones o imágenes específicas
  // según las palabras ingresadas.
}

function leerTextoEnVozAlta() {
  const texto = document.getElementById('textoEntradaVoz').value.trim();

  if (!texto) {
    alert('Por favor, escribe algo en el cuadro de texto.');
    return;
  }

  // Detener cualquier síntesis de voz en curso
  window.speechSynthesis.cancel();

  // Crear una nueva instancia de síntesis de voz
  const utterance = new SpeechSynthesisUtterance(texto);
  utterance.lang = 'es-ES'; // Idioma español
  window.speechSynthesis.speak(utterance);
}

function iniciarLecturaTexto() {
  const texto = document.getElementById('textoEntradaVoz').value.trim();

  if (!texto) {
    alert('Por favor, escribe algo en el cuadro de texto.');
    return;
  }

  leerTextoEnVozAlta();
}

function restablecerConfiguracion() {
  // Valores predeterminados
  const tamañoTextoDefault = 16; // Tamaño de texto predeterminado

  // Restablecer tamaño de texto
  ajustarTamañoTexto(tamañoTextoDefault);
  document.getElementById('tamañoTexto').value = tamañoTextoDefault;

  // Restablecer colores eliminando estilos en línea
  const botones = document.querySelectorAll('button');
  botones.forEach(boton => {
    boton.style.backgroundColor = ''; // Elimina el estilo en línea
    boton.style.color = ''; // Elimina el estilo en línea
  });

  const textos = document.querySelectorAll('body, h1, h2, h3, h4, h5, h6, p, label, textarea, select');
  textos.forEach(texto => {
    texto.style.color = ''; // Elimina el estilo en línea
  });

  // Eliminar configuraciones guardadas en localStorage
  localStorage.removeItem('tamañoTexto');
  localStorage.removeItem('colorInterfaz');

  alert('Configuración restablecida a los valores predeterminados.');
}

let colorTextoDefault;
let colorBotonDefault;

window.onload = () => {
  // Guardar los colores iniciales
  const primerBoton = document.querySelector('button');
  const primerTexto = document.querySelector('body');

  colorBotonDefault = primerBoton ? getComputedStyle(primerBoton).backgroundColor : '#007bff'; // Color predeterminado de los botones
  colorTextoDefault = primerTexto ? getComputedStyle(primerTexto).color : '#000000'; // Color predeterminado del texto

  // Aplicar configuraciones guardadas en localStorage
  const tamañoTexto = localStorage.getItem('tamañoTexto');
  const colorInterfaz = localStorage.getItem('colorInterfaz');

  if (tamañoTexto) {
    ajustarTamañoTexto(tamañoTexto);
    document.getElementById('tamañoTexto').value = tamañoTexto;
  }

  if (colorInterfaz) {
    cambiarColorInterfaz(colorInterfaz);
    document.getElementById('colorPicker').value = colorInterfaz;
  }
};

function mostrarEstado(mensaje) {
  const notificacion = document.getElementById('notificacion');
  notificacion.innerText = mensaje;
  notificacion.style.display = 'block';

  setTimeout(() => {
    notificacion.style.display = 'none';
  }, 3000); // Ocultar después de 3 segundos
}

// Ejemplo de uso:
function ajustarTamañoTexto(tamaño) {
  document.body.style.fontSize = `${tamaño}px`;
  localStorage.setItem('tamañoTexto', tamaño);
  mostrarEstado(`Tamaño de texto ajustado a ${tamaño}px`);
}

let historialConfiguraciones = [];

function guardarConfiguracionActual() {
  const configuracionActual = {
    tamañoTexto: localStorage.getItem('tamañoTexto') || '16',
    colorInterfaz: localStorage.getItem('colorInterfaz') || '#000000',
  };
  historialConfiguraciones.push(configuracionActual);
}

function deshacerConfiguracion() {
  if (historialConfiguraciones.length > 0) {
    const ultimaConfiguracion = historialConfiguraciones.pop();
    ajustarTamañoTexto(ultimaConfiguracion.tamañoTexto);
    cambiarColorInterfaz(ultimaConfiguracion.colorInterfaz);
    mostrarEstado('Se deshizo el último cambio.');
  } else {
    mostrarEstado('No hay cambios para deshacer.');
  }
}

function verificarTextoEntrada() {
  const textoEntrada = document.getElementById('textoEntradaVoz');
  if (!textoEntrada) return; // evita errores si el elemento no existe

  const texto = textoEntrada.value.trim();
  const botonLeer = document.querySelector('button[onclick="leerTextoEnVozAlta()"]');
  if (botonLeer) botonLeer.disabled = texto === '';
}

// Agregar el evento al cuadro de texto **después de que el DOM cargue**
document.addEventListener('DOMContentLoaded', () => {
  const entrada = document.getElementById('textoEntradaVoz');
  if (entrada) {
    entrada.addEventListener('input', verificarTextoEntrada);
  } else {
    console.error("Elemento 'textoEntradaVoz' no encontrado");
  }
});

// Atajos de teclado
document.addEventListener('keydown', (event) => {
  switch (event.key) {
    case '1':
      mostrarSeccionReconocimiento();
      break;
    case '2':
      mostrarSeccionNotas();
      break;
    case '3':
      mostrarSeccionEditar();
      break;
    case '4':
      mostrarSeccionAccesibilidad();
      break;
    default:
      break;
  }
});

function mostrarError(mensaje) {
  const notificacion = document.getElementById('notificacion');
  notificacion.innerText = `⚠️ Error: ${mensaje}`;
  notificacion.style.backgroundColor = '#dc3545'; // Rojo para errores
  notificacion.style.display = 'block';

  setTimeout(() => {
    notificacion.style.display = 'none';
  }, 5000); // Ocultar después de 5 segundos
}

// Conexion del ESP32 a la pagian web para recibir datos por medio de websockets
let socket;

function conectarGuante() {
  const textoSalidaSenas = document.getElementById('textoSalidaSenas');
  if (!textoSalidaSenas) return console.error("Elemento 'textoSalidaSenas' no encontrado");

  textoSalidaSenas.innerText = "Conectando al guante...";

  // Dirección del ESP32 como AP
  socket = new WebSocket("ws://192.168.4.1/ws");

  socket.onopen = () => {
    textoSalidaSenas.innerText = "✅ Guante conectado vía WebSocket.";
  };

  socket.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);

      // Mostrar datos en los <span> del HTML
      for (let i = 1; i <= 5; i++) {
        ["ax","ay","az","gx","gy","gz"].forEach((c) => {
          const id = `s${i}_${c}`;
          const el = document.getElementById(id);
          if (el && data[id] !== undefined) {
            el.textContent = data[id].toFixed(2);
          }
        });
      }

      textoSalidaSenas.innerText = "Recibiendo datos de los sensores...";

    } catch (e) {
      console.error("Error al interpretar los datos:", e);
      textoSalidaSenas.innerText = "❌ Error al interpretar los datos.";
    }
  };

  socket.onerror = () => {
    textoSalidaSenas.innerText = "⚠️ Error en la conexión WebSocket.";
  };

  socket.onclose = () => {
    textoSalidaSenas.innerText = "🔌 Conexión cerrada.";
  };
}


// Animaciones del avatar (A–Z) + control de estado
// --------------------------------------------------------------
const letras = [
  "A","B","C","D","E","F","G","H","I","J","K","L","LL","M",
  "N","Ñ","O","P","Q","R","S","T","U","V","W","X","Y","Z"
];

// Duraciones específicas basadas en tus frames (en milisegundos aprox.)
const duraciones = {
  "Z": 960,
  "Ñ": 720,
  "LL": 440,
  "K": 480,
  "J": 640,
  "I": 380,
  "C": 760
};

// Duración por defecto (para letras que no especificaste)
const DURACION_DEFECTO = 400;

document.addEventListener("DOMContentLoaded", () => {
  const avatar = document.getElementById("modeloLSM");
  const boton = document.getElementById("botonTraducir");

  if (!avatar || !boton) {
    console.error("Faltan elementos en el DOM (#modeloLSM o #botonTraducir).");
    return;
  }

  avatar.pause();
  avatar.animationName = "Idle";

  boton.addEventListener("click", async () => {
    const texto = document.getElementById("textoEntradaVoz").value.trim();
    if (!texto) {
      console.warn("No se ingresó texto para traducir.");
      return;
    }

    console.log("Reproduciendo palabra:", texto.toUpperCase());
    await reproducirPalabra(texto, avatar);
  });
});

async function reproducirPalabra(texto, avatar) {
  avatar.pause();
  const letrasTexto = texto.toUpperCase().split("");

  for (let letra of letrasTexto) {
    if (letras.includes(letra)) {
      await reproducirAnimacion(letra, avatar);
      await esperar(250); // pausa corta entre letras
    } else if (letra === " ") {
      await esperar(600); // pausa más larga entre palabras
    }
  }

  avatar.animationName = "Idle";
  avatar.pause();
  console.log("Animación finalizada completamente.");
}

function reproducirAnimacion(letra, avatar) {
  return new Promise(resolve => {
    const letraMayus = letra.toUpperCase();

    if (!avatar.availableAnimations.includes(letraMayus)) {
      console.warn(`No existe animación para ${letraMayus}`);
      return resolve();
    }

    avatar.pause();
    avatar.animationName = null; // limpiar pista anterior
    avatar.currentTime = 0;
    avatar.playbackRate = 1.0;

    const duracion = duraciones[letraMayus] || DURACION_DEFECTO;

    // Forzar la nueva animación
    setTimeout(() => {
      avatar.animationName = letraMayus;
      avatar.currentTime = 0;
      avatar.play();

      // Detener según duración de la animación
      setTimeout(() => {
        avatar.pause();
        avatar.animationName = "Idle";
        resolve();
      }, duracion);
    }, 100);
  });
}

function esperar(ms) {
  return new Promise(res => setTimeout(res, ms));
}
