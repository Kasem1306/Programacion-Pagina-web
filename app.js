// Simulación de datos dinámicos (estructura JSON tipo API RESTful)
const productosAPI = [
  {
    id: 1,
    nombre: "Raqueta Babolat Pure Aero",
    categoria: "raquetas",
    nivel: "Intermedio",
    precio: 4890,
    imagen: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=600",
    descripcion: "Cabeza 100 in², 300g. Gran generación de efecto (topspin) y potencia equilibrada.",
    detalleTecnico: "Patrón 16x19 | Rigidez 69 RA | Ideal para jugadores de fondo de cancha."
  },
  {
    id: 2,
    nombre: "Raqueta Wilson Clash 100L",
    categoria: "raquetas",
    nivel: "Principiante",
    precio: 4250,
    imagen: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=600",
    descripcion: "Ligera (280g) y muy cómoda para el brazo. Facilita el contacto limpio con la pelota.",
    detalleTecnico: "Cabeza 100 in² | Balance ligero | Excelente absorción de vibraciones."
  },
  {
    id: 3,
    nombre: "Raqueta Head Speed Pro",
    categoria: "raquetas",
    nivel: "Avanzado",
    precio: 5390,
    imagen: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=600",
    descripcion: "Peso de 310g y patrón cerrado para máxima precisión en golpes rápidos.",
    detalleTecnico: "Patrón 18x20 | Perfil 23 mm | Control quirúrgico para nivel competitivo."
  },
  {
    id: 4,
    nombre: "Cuerda Luxilon ALU Power 125",
    categoria: "cuerdas",
    nivel: "Avanzado",
    precio: 580,
    imagen: "https://images.unsplash.com/photo-1617083934555-ac7d4fee8909?w=600",
    descripcion: "Copoliéster de alto rendimiento. Máxima durabilidad y control en impactos fuertes.",
    detalleTecnico: "Calibre 16L (1.25 mm) | Tensión recomendada: 48 - 54 lbs."
  },
  {
    id: 5,
    nombre: "Tenis ASICS Gel-Resolution Clay",
    categoria: "calzado",
    nivel: "Todos",
    precio: 3490,
    imagen: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
    descripcion: "Suela de espiga completa diseñada para agarre superior en cancha de arcilla.",
    detalleTecnico: "Tecnología Dynawall | Refuerzo lateral contra torceduras."
  },
  {
    id: 6,
    nombre: "Tubo Pelotas Wilson US Open (3 pzas)",
    categoria: "pelotas",
    nivel: "Todos",
    precio: 245,
    imagen: "https://images.unsplash.com/photo-1587280501635-68a0e82cd5ff?w=600",
    descripcion: "Pelotas presurizadas oficiales de torneo para cancha dura y competencia.",
    detalleTecnico: "Fieltro Extra Duty aprobado por la ITF."
  },
  {
    id: 7,
    nombre: "Raquetero Térmico 9 Raquetas",
    categoria: "accesorios",
    nivel: "Todos",
    precio: 2690,
    imagen: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
    descripcion: "Compartimento con aislamiento térmico para proteger la tensión de tus cuerdas.",
    detalleTecnico: "3 compartimentos principales + bolsillo ventilado para calzado."
  }
];

let carrito = [];

const contenedorProductos = document.getElementById("contenedorProductos");
const listaCarrito = document.getElementById("listaCarrito");
const totalCarrito = document.getElementById("totalCarrito");
const contadorCarrito = document.getElementById("contadorCarrito");

// Renderizar tarjetas de producto
function mostrarProductos(lista) {
  contenedorProductos.innerHTML = "";

  if (lista.length === 0) {
    contenedorProductos.innerHTML = `
      <div class="col-12 text-center py-4">
        <p class="text-muted">No se encontraron productos con ese filtro.</p>
      </div>`;
    return;
  }

  lista.forEach(prod => {
    const col = document.createElement("div");
    col.className = "col-12 col-md-6 col-lg-4";

    col.innerHTML = `
      <article class="card h-100 card-producto shadow-sm">
        <img src="${prod.imagen}" class="card-img-top" alt="${prod.nombre}">
        <div class="card-body d-flex flex-column">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="badge bg-success">${prod.nivel}</span>
            <span class="text-muted small text-uppercase">${prod.categoria}</span>
          </div>
          <h5 class="card-title fw-bold">${prod.nombre}</h5>
          <p class="card-text text-secondary small">${prod.descripcion}</p>
          <p class="fs-5 fw-bold text-dark mt-auto mb-3">$${prod.precio.toLocaleString("es-MX")} MXN</p>
          <div class="d-flex gap-2">
            <button type="button" class="btn btn-tenis flex-grow-1" onclick="agregarAlCarrito(${prod.id})">
              Agregar al carrito
            </button>
            <button
              type="button"
              class="btn btn-outline-secondary"
              data-bs-toggle="popover"
              data-bs-trigger="focus"
              title="Ficha Técnica"
              data-bs-content="${prod.detalleTecnico}">
              + Info
            </button>
          </div>
        </div>
      </article>
    `;

    contenedorProductos.appendChild(col);
  });

  inicializarPopoversYTooltips();
}

// Filtrar por categoría
function filtrarCategoria(categoria) {
  if (categoria === "todos") {
    mostrarProductos(productosAPI);
  } else {
    const filtrados = productosAPI.filter(p => p.categoria === categoria);
    mostrarProductos(filtrados);
  }
}

// Buscador en tiempo real
document.getElementById("formBuscador").addEventListener("submit", function (e) {
  e.preventDefault();
  const texto = document.getElementById("inputBuscador").value.toLowerCase().trim();
  const resultados = productosAPI.filter(
    p => p.nombre.toLowerCase().includes(texto) || p.descripcion.toLowerCase().includes(texto)
  );
  mostrarProductos(resultados);
});

// Agregar producto al carrito y disparar Toast
function agregarAlCarrito(idProducto) {
  const producto = productosAPI.find(p => p.id === idProducto);
  if (!producto) return;

  carrito.push(producto);
  actualizarCarrito();

  const toastEl = document.getElementById("toastCarrito");
  document.getElementById("mensajeToast").textContent = `"${producto.nombre}" se agregó a tu carrito.`;
  const toast = new bootstrap.Toast(toastEl);
  toast.show();
}

// Eliminar producto del carrito
function eliminarDelCarrito(indice) {
  carrito.splice(indice, 1);
  actualizarCarrito();
}

// Actualizar vista del Offcanvas del carrito
function actualizarCarrito() {
  contadorCarrito.textContent = carrito.length;
  listaCarrito.innerHTML = "";

  let total = 0;

  carrito.forEach((item, index) => {
    total += item.precio;
    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    li.innerHTML = `
      <div>
        <div class="fw-semibold">${item.nombre}</div>
        <small class="text-muted">$${item.precio.toLocaleString("es-MX")} MXN</small>
      </div>
      <button class="btn btn-sm btn-outline-danger" onclick="eliminarDelCarrito(${index})">Quitar</button>
    `;
    listaCarrito.appendChild(li);
  });

  if (carrito.length === 0) {
    listaCarrito.innerHTML = `<li class="list-group-item text-muted text-center">Tu carrito está vacío.</li>`;
  }

  totalCarrito.textContent = `$${total.toLocaleString("es-MX")} MXN`;
}

// Inicialización de Tooltips y Popovers de Bootstrap 5
function inicializarPopoversYTooltips() {
  const tooltipList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
  tooltipList.map(el => new bootstrap.Tooltip(el));

  const popoverList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
  popoverList.map(el => new bootstrap.Popover(el));
}

// Carga inicial
document.addEventListener("DOMContentLoaded", function () {
  mostrarProductos(productosAPI);
  actualizarCarrito();
});
