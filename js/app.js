// Fotos reales con licencia libre (Wikimedia Commons / Flickr)
const wiki = (ruta, archivo) => `https://upload.wikimedia.org/wikipedia/commons/thumb/${ruta}/${archivo}/960px-${archivo}`;

// Lista de PCs de Prefabricados PC
const productos = [
  { nombre: "PC Gamer Básica", detalle: "Ryzen 5 5600G · 16 GB RAM · SSD 512 GB. Ideal para juegos populares en 1080p.", precio: "Desde S/ 1,899", img: "https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA2L3Vwd2s2MjMzOTUxMy13aWtpbWVkaWEtaW1hZ2Uta293bWlwcTMuanBn.jpg" },
  { nombre: "PC Gamer Pro", detalle: "Core i5 · RTX 4060 · 32 GB RAM · refrigeración líquida y RGB.", precio: "Desde S/ 3,999", img: wiki("d/de", "Ricer_gaming_PC_with_CPU_watercooler.jpg") },
  { nombre: "PC Gamer Ultra", detalle: "Ryzen 7 · RTX 4070 Ti · 32 GB RAM · case de vidrio con 9 ventiladores RGB.", precio: "Desde S/ 6,499", img: wiki("b/bd", "2025_Wn%C4%99trze_komputera_PC.jpg") },
  { nombre: "PC Diseño y Edición", detalle: "Core i7 · 64 GB RAM · SSD 2 TB. Para render, video y programas 3D.", precio: "Desde S/ 5,299", img: wiki("c/cf", "Scientist_working_with_personal_computer%2C_2013_%28Dell_Precision_T3500_Workstation%29.jpeg") },
  { nombre: "PC Oficina y Estudio", detalle: "Core i3 · 8 GB RAM · SSD 256 GB · monitor 22\". Office y clases virtuales.", precio: "Desde S/ 1,299", img: "https://cdn.stocksnap.io/img-thumbs/960w/EET3361NET.jpg" },
  { nombre: "Mini PC", detalle: "Celeron N4000 · 4 GB RAM · ultra compacta y silenciosa para caja o recepción.", precio: "Desde S/ 699", img: wiki("1/14", "Minisforum_N40_Mini_PC_VGA_port.jpg") }
];

// Créditos de las fotos (requeridos por la licencia Creative Commons)
const creditos = [
  ["Portada", "Saurabh Mention", "CC0", "https://wordpress.org/photos/photo/9776a9aac6/"],
  ["Básica", "rawpixel", "CC0", "https://www.rawpixel.com/image/3295466/free-photo-image-cc0-creative-commons"],
  ["Pro", "Benlisquare", "CC BY-SA 4.0", "https://commons.wikimedia.org/w/index.php?curid=177358655"],
  ["Ultra", "Jacek Halicki", "CC BY-SA 4.0", "https://commons.wikimedia.org/w/index.php?curid=162565639"],
  ["Diseño", "ipasadelaide / Jennie Groom", "CC BY 2.0", "https://commons.wikimedia.org/w/index.php?curid=136915307"],
  ["Oficina", "Startup Stock Photos", "CC0", "https://stocksnap.io/photo/graphicdesign-photoshop-EET3361NET"],
  ["Mini PC", "Goovaeh8fot6yugh", "CC0", "https://commons.wikimedia.org/w/index.php?curid=158616171"]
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
    `¡Gracias, ${nombre}! Te enviaremos por WhatsApp la cotización de "${selector.value}".`;
  e.target.reset();
});
