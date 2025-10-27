const selectCurso = document.getElementById("selectCurso");
const imagenClase = document.getElementById("imagenClase");
const btnSeleccionarImagen = document.getElementById("btnSeleccionarImagen");
const previewImagen = document.getElementById("previewImagen");
const btnRegistrar = document.getElementById("btnRegistrar");
const pendientes = document.getElementById("pendientes");
const enProgreso = document.getElementById("enProgreso");
const finalizadas = document.getElementById("finalizadas");

// ---------- Seleccionar imagen o tomar foto ----------
btnSeleccionarImagen.addEventListener("click", async () => {
  const opcion = confirm("¿Deseas tomar una foto ahora? (Aceptar = Tomar foto / Cancelar = Seleccionar imagen)");

  if (opcion) {
    imagenClase.removeAttribute("capture");
    imagenClase.setAttribute("capture", "environment");
  } else {
    imagenClase.removeAttribute("capture");
  }

  imagenClase.click();
});

// Mostrar vista previa
imagenClase.addEventListener("change", () => {
  const archivo = imagenClase.files[0];
  if (archivo) {
    const reader = new FileReader();
    reader.onload = () => {
      previewImagen.innerHTML = `<img src="${reader.result}" alt="Vista previa">`;
    };
    reader.readAsDataURL(archivo);
  } else {
    previewImagen.innerHTML = "";
  }
});

// ---------- Datos locales ----------
let clases = JSON.parse(localStorage.getItem("clases")) || [];

function guardar() {
  localStorage.setItem("clases", JSON.stringify(clases));
  renderizarListas();
}

// ---------- Registrar nueva clase ----------
btnRegistrar.addEventListener("click", () => {
  const curso = selectCurso.value;
  const imagen = imagenClase.files[0];

  if (!curso) return alert("Selecciona un curso");
  if (!imagen) return alert("Selecciona o toma una foto");

  const reader = new FileReader();
  reader.onload = () => {
    const nuevaClase = {
      curso,
      fecha: new Date().toLocaleString(),
      imagen: reader.result,
      estado: "pendiente"
    };
    clases.push(nuevaClase);
    guardar();
    imagenClase.value = "";
    selectCurso.value = "";
    previewImagen.innerHTML = "";
    alert("✅ Clase registrada como Pendiente");
  };
  reader.readAsDataURL(imagen);
});

// ---------- Cambiar estado ----------
function cambiarEstado(index) {
  const clase = clases[index];
  if (clase.estado === "pendiente") clase.estado = "en_progreso";
  else if (clase.estado === "en_progreso") clase.estado = "finalizada";
  guardar();
}

// ---------- Eliminar clase ----------
function eliminarClase(index) {
  if (confirm("¿Eliminar esta clase?")) {
    clases.splice(index, 1);
    guardar();
  }
}

// ---------- Renderizar listas ----------
function renderizarListas() {
  pendientes.innerHTML = "";
  enProgreso.innerHTML = "";
  finalizadas.innerHTML = "";

  clases.forEach((c, i) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${c.curso}</strong><br>
      <small>${c.fecha}</small><br>
      <img src="${c.imagen}" alt="Clase">
      <br>
      <button class="estado-btn" onclick="cambiarEstado(${i})">
        ${c.estado === "pendiente"
          ? "➡ Pasar a En progreso"
          : c.estado === "en_progreso"
          ? "✅ Finalizar"
          : "✔ Finalizada"}
      </button>
      <button class="estado-btn" style="background:#bb3e03" onclick="eliminarClase(${i})">🗑 Eliminar</button>
    `;

    if (c.estado === "pendiente") pendientes.appendChild(li);
    else if (c.estado === "en_progreso") enProgreso.appendChild(li);
    else finalizadas.appendChild(li);
  });
}

renderizarListas();
