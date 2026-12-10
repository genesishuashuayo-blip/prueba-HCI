document.addEventListener("DOMContentLoaded", () => {
  /* 1. Interacciones de index.html (Estudiantes y Egresados) */
  const formBusquedaEst = document.getElementById("form-busqueda-estudiantes");
  const estadoBusqueda = document.getElementById("estado-busqueda");

  if (formBusquedaEst) {
    formBusquedaEst.addEventListener("submit", (e) => {
      e.preventDefault();
      const palabra = document.getElementById("palabra-clave").value.trim();
      const modalidad = document.getElementById("modalidad-est").value;
      const tarjetas = document.querySelectorAll(".job-card");
      let visibles = 0;

      tarjetas.forEach((tarjeta) => {
        const texto = tarjeta.textContent.toLowerCase();
        const modTarjeta = tarjeta.getAttribute("data-modalidad");
        const coincideTexto = palabra === "" || texto.includes(palabra.toLowerCase());
        const coincideMod = modalidad === "todas" || modTarjeta === modalidad;

        if (coincideTexto && coincideMod) {
          tarjeta.style.display = "block";
          visibles++;
        } else {
          tarjeta.style.display = "none";
        }
      });

      estadoBusqueda.textContent = `Se encontraron ${visibles} convocatorias verificadas según tus filtros.`;
    });
  }

  const botonesPostular = document.querySelectorAll(".btn-postular");
  const listaPostulaciones = document.getElementById("lista-postulaciones");
  const feedbackProf = document.getElementById("feedback-profesional");

  botonesPostular.forEach((btn) => {
    btn.addEventListener("click", () => {
      const puesto = btn.getAttribute("data-puesto");
      btn.textContent = "Postulación enviada ✔";
      btn.disabled = true;

      if (listaPostulaciones) {
        const li = document.createElement("li");
        li.innerHTML = `<strong>${puesto}</strong><span class="status-pill">CV Enviado · Confirmado hoy</span>`;
        listaPostulaciones.prepend(li);
      }

      if (feedbackProf) {
        feedbackProf.textContent = `Postulación confirmada para "${puesto}". Tu perfil se compartió según tus reglas de privacidad.`;
      }
    });
  });

  const botonesGuardar = document.querySelectorAll(".btn-guardar");
  botonesGuardar.forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.textContent = "Recordatorio activo 🔔";
      btn.disabled = true;
    });
  });

  const btnActualizarIA = document.getElementById("btn-actualizar-ia");
  const resultadoIAEst = document.getElementById("resultado-ia-estudiantes");

  if (btnActualizarIA && resultadoIAEst) {
    btnActualizarIA.addEventListener("click", () => {
      const rol = document.getElementById("meta-rol").value;
      const rutas = {
        frontend: {
          brecha: "Accesibilidad Web (WCAG) y JavaScript DOM.",
          curso: "Fundamentos de Interfaces Accesibles (12h · Certificado)."
        },
        datos: {
          brecha: "Consultas SQL Avanzadas y Visualización de KPIs.",
          curso: "Analítica Aplicada para Negocios (16h · Certificado)."
        },
        ux: {
          brecha: "Arquitectura de Información y Pruebas de Usabilidad.",
          curso: "Diseño Centrado en el Usuario desde Cero (14h · Certificado)."
        }
      };

      const seleccion = rutas[rol];
      resultadoIAEst.innerHTML = `
        <p><strong>Brecha detectada:</strong> ${seleccion.brecha}</p>
        <p><strong>Curso gratuito recomendado:</strong> ${seleccion.curso}</p>
      `;
    });
  }

  /* 2. Interacciones de profesionales.html (Reconversión y Privacidad) */
  const formReconversion = document.getElementById("form-reconversion");
  const resultadoReconversion = document.getElementById("resultado-reconversion");

  if (formReconversion && resultadoReconversion) {
    formReconversion.addEventListener("submit", (e) => {
      e.preventDefault();
      const sector = document.getElementById("sector-actual").value.trim() || "tu sector actual";
      const habilidades = document.getElementById("habilidades-clave").value.trim() || "tus competencias";

      resultadoReconversion.innerHTML = `
        <p><strong>Sectores compatibles sugeridos desde ${sector}:</strong> Tecnología (Product Operations), Banca Digital y Consultoría de Procesos.</p>
        <p class="small-text">Criterio IA basado en: ${habilidades}. Puedes editar estos parámetros en cualquier momento.</p>
      `;
    });
  }

  const formPrivacidad = document.getElementById("form-privacidad");
  const estadoPrivacidad = document.getElementById("estado-privacidad");

  if (formPrivacidad && estadoPrivacidad) {
    formPrivacidad.addEventListener("submit", (e) => {
      e.preventDefault();
      estadoPrivacidad.textContent = "Preferencias de privacidad actualizadas. Ninguna empresa fuera de tus postulaciones verá tus datos.";
    });
  }

  /* 3. Interacciones de accesible.html (Diseño Inclusivo y Lectura Fácil) */
  const btnTextoGrande = document.getElementById("btn-texto-grande");
  if (btnTextoGrande) {
    btnTextoGrande.addEventListener("click", () => {
      const activo = document.documentElement.classList.toggle("large-font");
      btnTextoGrande.setAttribute("aria-pressed", String(activo));
      btnTextoGrande.textContent = activo ? "Restaurar tamaño de letra normal" : "Aumentar tamaño de letra";
    });
  }

  const btnLeerPagina = document.getElementById("btn-leer-pagina");
  if (btnLeerPagina) {
    btnLeerPagina.addEventListener("click", () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const texto = document.getElementById("contenido-principal").innerText;
        const locucion = new SpeechSynthesisUtterance(texto.slice(0, 500));
        locucion.lang = "es-ES";
        window.speechSynthesis.speak(locucion);
      }
    });
  }

  const formTraductor = document.getElementById("form-traductor");
  const resultadoTraduccion = document.getElementById("resultado-traduccion");

  if (formTraductor && resultadoTraduccion) {
    formTraductor.addEventListener("submit", (e) => {
      e.preventDefault();
      const entrada = document.getElementById("texto-tecnico").value.trim();
      resultadoTraduccion.innerHTML = `
        <p><strong>Explicación sencilla del aviso analizado:</strong></p>
        <p>El texto <em>"${entrada}"</em> indica que la empresa busca una persona puntual, dispuesta a aprender sus programas internos de computadora y cumplir con su horario laboral acordado.</p>
      `;
    });
  }

  const formSimple = document.getElementById("form-simple");
  const confirmacionSimple = document.getElementById("confirmacion-simple");

  if (formSimple && confirmacionSimple) {
    formSimple.addEventListener("submit", (e) => {
      e.preventDefault();
      const nombre = document.getElementById("nombre-simple").value.trim();
      const telefono = document.getElementById("telefono-simple").value.trim();
      const puesto = document.getElementById("puesto-simple").value;

      confirmacionSimple.hidden = false;

      if (!nombre || !telefono) {
        confirmacionSimple.textContent = "Por favor, escribe tu nombre y tu número de celular antes de enviar.";
        return;
      }

      confirmacionSimple.textContent = `¡Listo, ${nombre}! Tu postulación para "${puesto}" fue registrada con éxito. Te llamaremos al ${telefono}.`;
      formSimple.reset();
    });
  }
});