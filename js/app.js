// Portada de cada producto: imagen SVG dibujada con código
function portada(tipo, c, fondo) {
  const r = (x, y, w, h, o = 1) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" opacity="${o}"/>`;
  const v = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fondo}"/>`;
  let d = "";
  if (tipo === "casa") d = `<polygon points="200,60 330,150 70,150" fill="${c}"/>` + r(95, 150, 210, 110, .85) + v(180, 195, 40, 65) + v(115, 175, 40, 35) + v(245, 175, 40, 35);
  if (tipo === "oficina") d = r(60, 110, 280, 130) + v(80, 135, 70, 50) + v(165, 135, 70, 50) + v(255, 150, 60, 90) + r(50, 240, 300, 12, .6);
  if (tipo === "cerco") for (let i = 0; i < 6; i++) { d += r(50 + i * 62, 90, 18, 170); for (let j = 0; j < 4 && i < 5; j++) d += r(68 + i * 62, 110 + j * 38, 44, 32, .6); }
  if (tipo === "techo") { for (let i = 0; i < 4; i++) d += r(60, 100 + i * 36, 280, 26, 1 - i * .15); d += r(60, 250, 280, 10); }
  if (tipo === "caseta") d = r(130, 70, 140, 22) + r(140, 92, 120, 168, .85) + v(155, 110, 90, 55) + v(180, 185, 40, 75);
  if (tipo === "columnas") for (let i = 0; i < 4; i++) d += r(80 + i * 70, 80, 34, 180, .95 - i * .12) + r(72 + i * 70, 70, 50, 14);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="${fondo}"/>${r(0, 260, 400, 40, .25)}${d}</svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

// Lista de productos de Prefabricados PC
const productos = [
  { nombre: "Casa prefabricada", detalle: "Vivienda de 36 m² con 2 ambientes, techo y puerta.", precio: "Desde S/ 8,500", img: portada("casa", "#2f6f4f", "#cfe8d8") },
  { nombre: "Módulo de oficina", detalle: "Ideal para obras y negocios, con ventanas y puerta.", precio: "Desde S/ 5,200", img: portada("oficina", "#24507a", "#d4e4f4") },
  { nombre: "Cerco de concreto", detalle: "Placas y columnas prefabricadas por metro lineal.", precio: "Desde S/ 120 / ml", img: portada("cerco", "#7a5a24", "#f1e3c8") },
  { nombre: "Loza para techo", detalle: "Viguetas y placas listas para techar rápido.", precio: "Desde S/ 95 / m²", img: portada("techo", "#6b2f4f", "#f1d6e3") },
  { nombre: "Caseta de seguridad", detalle: "Caseta individual con ventana panorámica.", precio: "Desde S/ 2,800", img: portada("caseta", "#3d3d3d", "#e3e3e3") },
  { nombre: "Columnas de concreto", detalle: "Columnas reforzadas de 2.4 m para cercos y naves.", precio: "Desde S/ 65 / unidad", img: portada("columnas", "#8a3b12", "#f6dccb") }
];

const lista = document.getElementById("lista-productos");
const selector = document.getElementById("producto");

productos.forEach(p => {
  lista.innerHTML += `
    <article class="tarjeta">
      <img src="${p.img}" alt="${p.nombre}">
      <div class="tarjeta-cuerpo">
        <h3>${p.nombre}</h3>
        <p>${p.detalle}</p>
        <p class="precio">${p.precio}</p>
        <a href="#contacto" class="boton" onclick="elegir('${p.nombre}')">Cotizar</a>
      </div>
    </article>`;
  selector.innerHTML += `<option>${p.nombre}</option>`;
});

function elegir(nombre) {
  selector.value = nombre;
}

document.getElementById("form-cotizar").addEventListener("submit", e => {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value;
  document.getElementById("respuesta").textContent =
    `¡Gracias, ${nombre}! Te contactaremos pronto con tu cotización de "${selector.value}".`;
  e.target.reset();
});
