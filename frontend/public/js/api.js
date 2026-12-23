import { API_BASE } from "./config.js";

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers ?? {}) },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `Error HTTP ${res.status}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

export const getCategorias = () => request("/Categorias");

export const getProductos = ({ buscar = "", categoriaId = "" } = {}) => {
  const params = new URLSearchParams();
  if (buscar.trim()) params.set("buscar", buscar.trim());
  if (categoriaId) params.set("categoriaId", categoriaId);
  const qs = params.toString();
  return request(`/Productos${qs ? `?${qs}` : ""}`);
};

export const getProductoById = (id) => request(`/Productos/${id}`);
export const createProducto = (payload) =>
  request("/Productos", { method: "POST", body: JSON.stringify(payload) });
export const updateProducto = (id, payload) =>
  request(`/Productos/${id}`, { method: "PUT", body: JSON.stringify(payload) });
export const deleteProducto = (id) =>
  request(`/Productos/${id}`, { method: "DELETE" });
