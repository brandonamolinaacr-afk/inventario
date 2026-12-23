import {
  getCategorias,
  getProductos,
  getProductoById,
  createProducto,
  updateProducto,
  deleteProducto,
} from "./api.js";
import { formatCRC, debounce, showBanner, escapeHtml } from "./ui.js";

const tbody = document.querySelector("#tbodyProductos");
const cards = document.querySelector("#cardsProductos");
const selCategoria = document.querySelector("#selCategoria");
const prodCategoriaId = document.querySelector("#prodCategoriaId");
const txtBuscar = document.querySelector("#txtBuscar");
const modal = document.querySelector("#modalProducto");
const form = document.querySelector("#formProducto");

async function cargarCategorias() {
  const cats = await getCategorias();
  selCategoria.innerHTML =
    `<option value="">Todas las categorías</option>` +
    cats.map((c) => `<option value="${c.id}">${escapeHtml(c.nombre)}</option>`).join("");
  prodCategoriaId.innerHTML = cats
    .map((c) => `<option value="${c.id}">${escapeHtml(c.nombre)}</option>`)
    .join("");
}

function renderProductos(items) {
  tbody.innerHTML = items
    .map(
      (p) => `
    <tr>
      <td class="px-4 py-3 font-medium">${escapeHtml(p.nombre)}</td>
      <td class="px-4 py-3 text-slate-600">${escapeHtml(p.categoriaNombre)}</td>
      <td class="px-4 py-3">${formatCRC(p.precio)}</td>
      <td class="px-4 py-3">${p.stock}</td>
      <td class="px-4 py-3 text-right space-x-2">
        <button data-edit="${p.id}" class="rounded border px-2.5 py-1 text-xs">Editar</button>
        <button data-del="${p.id}" class="rounded border border-red-300 px-2.5 py-1 text-xs text-red-600">Borrar</button>
      </td>
    </tr>`
    )
    .join("");

  cards.innerHTML = items
    .map(
      (p) => `
    <article class="rounded-xl border border-slate-200 bg-white p-4 space-y-2">
      <div class="flex items-center justify-between">
        <h3 class="font-semibold">${escapeHtml(p.nombre)}</h3>
        <span class="text-xs text-slate-500">${escapeHtml(p.categoriaNombre)}</span>
      </div>
      <p class="text-sm text-slate-600">Precio: ${formatCRC(p.precio)} · Stock: ${p.stock}</p>
      <div class="flex gap-2 pt-1">
        <button data-edit="${p.id}" class="rounded border px-3 py-1 text-xs">Editar</button>
        <button data-del="${p.id}" class="rounded border border-red-300 px-3 py-1 text-xs text-red-600">Borrar</button>
      </div>
    </article>`
    )
    .join("");
}

async function cargarProductos() {
  try {
    const items = await getProductos({
      buscar: txtBuscar.value,
      categoriaId: selCategoria.value,
    });
    renderProductos(items);
  } catch (err) {
    showBanner(`No se pudieron cargar los productos: ${err.message}`, true);
  }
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
    categoriaId: Number(document.querySelector("#prodCategoriaId").value),
  };
  if (payload.precio < 0 || payload.stock < 0) {
    showBanner("Precio y stock deben ser mayores o iguales a 0.", true);
    return;
  }
  try {
    if (id) await updateProducto(id, payload);
    else await createProducto(payload);
    modal.close();
    showBanner(id ? "Producto actualizado." : "Producto creado.");
    await cargarProductos();
  } catch (err) {
    showBanner(`Error al guardar: ${err.message}`, true);
  }
});

document.addEventListener("click", async (e) => {
  const editId = e.target.dataset.edit;
  const delId = e.target.dataset.del;
  try {
    if (editId) {
      const p = await getProductoById(editId);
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
      await deleteProducto(delId);
      showBanner("Producto eliminado.");
      await cargarProductos();
    }
  } catch (err) {
    showBanner(`Error en la operación: ${err.message}`, true);
  }
});

txtBuscar.addEventListener("input", debounce(cargarProductos, 250));
selCategoria.addEventListener("change", cargarProductos);

try {
  await cargarCategorias();
  await cargarProductos();
} catch (err) {
  showBanner(`Error inicializando la app: ${err.message}`, true);
}
