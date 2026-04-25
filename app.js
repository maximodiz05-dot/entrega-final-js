let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const contenedorProductos = document.getElementById("productos");
const carritoHTML = document.getElementById("carrito");
const totalHTML = document.getElementById("total");
const buscador = document.getElementById("buscador");

let productosGlobal = [];

// FETCH
fetch("productos.json")
    .then(res => res.json())
    .then(data => {
    productosGlobal = data;
    mostrarProductos(data);
    });

// MOSTRAR PRODUCTOS
function mostrarProductos(productos) {
    contenedorProductos.innerHTML = "";

    productos.forEach(prod => {
    const div = document.createElement("div");
    div.classList.add("card");

div.innerHTML = `
    <div class="card-img">
    <img src="${prod.img}" alt="${prod.nombre}">
    </div>
    <h3>${prod.nombre}</h3>
    <p>$${prod.precio}</p>
    <button>Agregar</button>
`;

    div.querySelector("button").addEventListener("click", () => {
        agregarAlCarrito(prod);
    });

    contenedorProductos.appendChild(div);
    });
}

// AGREGAR
function agregarAlCarrito(producto) {
    const existe = carrito.find(p => p.id === producto.id);

    if (existe) {
    existe.cantidad++;
    } else {
    carrito.push({ ...producto, cantidad: 1 });
    }

    actualizarCarrito();
}

// ACTUALIZAR
function actualizarCarrito() {
    carritoHTML.innerHTML = "";

    if (carrito.length === 0) {
    carritoHTML.innerHTML = "<p>Carrito vacío</p>";
    }

    carrito.forEach(prod => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${prod.nombre} x${prod.cantidad} - $${prod.precio * prod.cantidad}
        <button class="eliminar">❌</button>
    `;

    li.querySelector(".eliminar").addEventListener("click", () => {
        eliminarProducto(prod.id);
    });

    carritoHTML.appendChild(li);
    });

  const total = carrito.reduce((acc, prod) => acc + prod.precio * prod.cantidad, 0);
    totalHTML.textContent = total;

    localStorage.setItem("carrito", JSON.stringify(carrito));
}

// ELIMINAR
function eliminarProducto(id) {
    carrito = carrito.filter(prod => prod.id !== id);
    actualizarCarrito();
}

// VACIAR
document.getElementById("vaciar").addEventListener("click", () => {
    carrito = [];
    actualizarCarrito();
});

// FINALIZAR
document.getElementById("finalizar").addEventListener("click", () => {
    if (carrito.length === 0) {
    alert("El carrito está vacío");
    return;
    }

    alert("Gracias por tu compra 🛒");
    carrito = [];
    actualizarCarrito();
});

// BUSCADOR
buscador.addEventListener("input", () => {
    const filtro = productosGlobal.filter(prod =>
    prod.nombre.toLowerCase().includes(buscador.value.toLowerCase())
    );

    mostrarProductos(filtro);
});

// CARGA INICIAL
actualizarCarrito();