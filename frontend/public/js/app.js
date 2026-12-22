const API_BASE = "https://localhost:7100/api";

const tbody = document.querySelector("#tbodyProductos");
const cards = document.querySelector("#cardsProductos");
const selCategoria = document.querySelector("#selCategoria");
const prodCategoriaId = document.querySelector("#prodCategoriaId");
const txtBuscar = document.querySelector("#txtBuscar");
const modal = document.querySelector("#modalProducto");
const form = document.querySelector("#formProducto");

async function cargarCategorias() {
  const res = await fetch(`${API_BASE}/Categorias`);
  const cats = await res.json();
  selCategoria.innerHTML = `<option value="">Todas las categorías</option>` +
    cats.map(c => `<option value="${c.id}">${c.nombre}</option>`).join("");
  prodCategoriaId.innerHTML = cats.map(c => `<option value="${c.id}">${c.nombre}</option>`).join("");
}

async function cargarProductos() {
  const params = new URLSearchParams();
  if (txtBuscar.value.trim()) params.set("buscar", txtBuscar.value.trim());
  if (selCategoria.value) params.set("categoriaId", selCategoria.value);

  const res = await fetch(`${API_BASE}/Productos?${params}`);
  const items = await res.json();

  tbody.innerHTML = items.map(p => `
    <tr>
      <td class="px-4 py-3 font-medium">${p.nombre}</td>
      <td class="px-4 py-3 text-slate-600">${p.categoriaNombre}</td>
      <td class="px-4 py-3">₡${Number(p.precio).toFixed(2)}</td>
      <td class="px-4 py-3">${p.stock}</td>
      <td class="px-4 py-3 text-right space-x-2">
        <button data-edit="${p.id}" class="rounded border px-2.5 py-1 text-xs">Editar</button>
        <button data-del="${p.id}" class="rounded border border-red-300 px-2.5 py-1 text-xs text-red-600">Borrar</button>
      </td>
    </tr>
  `).join("");

  cards.innerHTML = items.map(p => `
    <article class="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
      <div class="flex items-center justify-between">
        <h3 class="font-semibold">${p.nombre}</h3>
        <span class="text-xs text-slate-500">${p.categoriaNombre}</span>
      </div>
      <p class="text-sm text-slate-600">Precio: ₡${Number(p.precio).toFixed(2)} · Stock: ${p.stock}</p>
      <div class="flex gap-2 pt-1">
        <button data-edit="${p.id}" class="rounded border px-3 py-1 text-xs">Editar</button>
        <button data-del="${p.id}" class="rounded border border-red-300 px-3 py-1 text-xs text-red-600">Borrar</button>
      </div>
    </article>
  `).join("");
}

document.querySelector("#btnNuevo").addEventListener("click", () => {
  form.reset();
  document.querySelector("#prodId").value = "";
  document.querySelector("#modalTitulo").textContent = "Nuevo producto";
  modal.showModal();
});

document.querySelector("#btnCancelar").addEventListener("click", () => modal.close());

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = document.querySelector("#prodId").value;
  const payload = {
    nombre: document.querySelector("#prodNombre").value.trim(),
    descripcion: document.querySelector("#prodDescripcion").value.trim() || null,
    precio: Number(document.querySelector("#prodPrecio").value),
    stock: Number(document.querySelector("#prodStock").value),
    categoriaId: Number(document.querySelector("#prodCategoriaId").value)
  };

  const url = id ? `${API_BASE}/Productos/${id}` : `${API_BASE}/Productos`;
  const method = id ? "PUT" : "POST";
  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (res.ok) {
    modal.close();
    await cargarProductos();
  }
});

document.addEventListener("click", async (e) => {
  const editId = e.target.dataset.edit;
  const delId = e.target.dataset.del;

  if (editId) {
    const res = await fetch(`${API_BASE}/Productos/${editId}`);
    const p = await res.json();
    document.querySelector("#prodId").value = p.id;
    document.querySelector("#prodNombre").value = p.nombre;
    document.querySelector("#prodDescripcion").value = p.descripcion ?? "";
    document.querySelector("#prodPrecio").value = p.precio;
    document.querySelector("#prodStock").value = p.stock;
    document.querySelector("#prodCategoriaId").value = p.categoriaId;
    document.querySelector("#modalTitulo").textContent = "Editar producto";
    modal.showModal();
  }

  if (delId) {
    const res = await fetch(`${API_BASE}/Productos/${delId}`, { method: "DELETE" });
    if (res.ok) await cargarProductos();
  }
});

txtBuscar.addEventListener("input", cargarProductos);
selCategoria.addEventListener("change", cargarProductos);

await cargarCategorias();
await cargarProductos();
