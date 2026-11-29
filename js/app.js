// Fotos reales con licencia libre (Wikimedia Commons / Flickr)
const wiki = (ruta, archivo) => `https://upload.wikimedia.org/wikipedia/commons/thumb/${ruta}/${archivo}/960px-${archivo}`;

// Lista de productos de Prefabricados PC
const productos = [
  { nombre: "Casa prefabricada", detalle: "Vivienda de madera y paneles, lista en pocos días.", precio: "Desde S/ 8,500", img: wiki("3/38", "Bolinas_House_%28117275921%29.jpeg") },
  { nombre: "Módulo de oficina", detalle: "Contenedores acondicionados para obras y negocios.", precio: "Desde S/ 5,200", img: wiki("3/3f", "Container_offices_01.jpg") },
  { nombre: "Cerco de concreto", detalle: "Placas y columnas prefabricadas por metro lineal.", precio: "Desde S/ 120 / ml", img: "https://live.staticflickr.com/8375/8589751666_cbf84112ee_b.jpg" },
  { nombre: "Loza aligerada", detalle: "Placas alveolares listas para techar rápido.", precio: "Desde S/ 95 / m²", img: wiki("d/d7", "Hollow_core_slabs.jpg") },
  { nombre: "Caseta de seguridad", detalle: "Caseta individual con ventana panorámica.", precio: "Desde S/ 2,800", img: wiki("b/be", "Guard_booth_outside_the_South_African_High_Commission_in_Canberra_December_2013.jpg") },
  { nombre: "Placas de concreto", detalle: "Placas reforzadas para muros, cercos y naves.", precio: "Desde S/ 65 / unidad", img: wiki("a/aa", "Concrete_slabs_balancing_a_crane.jpg") }
];

// Créditos de las fotos (requeridos por la licencia Creative Commons)
const creditos = [
  ["Casa", "Patrick Piemonte", "CC BY-SA 3.0", "https://commons.wikimedia.org/w/index.php?curid=82649978"],
  ["Oficina", "Immanuel Giel", "CC BY-SA 4.0", "https://commons.wikimedia.org/w/index.php?curid=71869226"],
  ["Cerco", "Armcon Precast", "CC BY 2.0", "https://www.flickr.com/photos/armconprecast/8589751666"],
  ["Loza", "Elie Malti", "CC BY-SA 4.0", "https://commons.wikimedia.org/w/index.php?curid=36333326"],
  ["Caseta", "Nick-D", "CC BY-SA 3.0", "https://commons.wikimedia.org/w/index.php?curid=30411016"],
  ["Placas", "JIP", "CC BY-SA 4.0", "https://commons.wikimedia.org/w/index.php?curid=142371541"]
];
document.querySelector(".footer").innerHTML += `<p class="creditos">Fotos: ${creditos.map(c => `<a href="${c[3]}" target="_blank" rel="noopener">${c[0]} – ${c[1]} (${c[2]})</a>`).join(" · ")}</p>`;

const lista = document.getElementById("lista-productos");
const selector = document.getElementById("producto");

productos.forEach(p => {
  lista.innerHTML += `
    <article class="tarjeta">
      <img src="${p.img}" alt="${p.nombre}" loading="lazy">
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
