 // ============================================================
  // EDITA ESTA LISTA CON TUS PROPIOS DIBUJOS
  // year  -> el año (o el texto que quieras, ej. "Verano 2022")
  // title -> título del dibujo
  // note  -> una frase corta sobre esa pieza
  // img   -> ruta al archivo, ej "images/mi-dibujo.jpg". Vacío "" = espacio reservado
const drawings = [
  { year: "2019", title:"drawing 1", note:"in this time I was just a printer, copying everything I saw", img:"images/dibujo1.jpeg" },
  { year: "2020", title:"drawing 2", note:"I started to draw my own things, but I was still copying a lot", img:"images/dibujo2.jpg" },
  { year: "2022", title:"drawing 3", note:"I used more my creativity, but still I needed to copy a lot", img:"images/dibujo3.jpeg" },
  { year: "2023", title:"drawing 4", note:"I started to draw my own things, using reference images", img:"images/dibujo4.jpg" },
  { year: "2025", title:"drawing 5", note:"In this period, I focused on developing my style, even I did some Inktober fest draws", img:"images/dibujo5.PNG" },
  { year: "2026", title:"drawing 6", note:"Finally I obtained my own digital drawing tablet, and I started to draw my own things", img:"images/dibujo6.png" }
];

const timeline = document.getElementById("timeline");

drawings.forEach((drawing, index) => {
    const entry = document.createElement("div");
    entry.className = "entry";
    entry.innerHTML = `
      <span class="year-tag">${drawing.year}</span>
      <div class="art-slot" data-img="${drawing.img}">
        ${drawing.img
          ? `<img src="${drawing.img}" alt="${drawing.title}" loading="lazy">`
          : `<span>Sin imagen todavía</span>`
        }
      </div>
      <h3>${drawing.title}</h3>
      <p>${drawing.note}</p>
    `;
    timeline.appendChild(entry);
});

// lightbox: hacer zoom al hacer click en una imagen real
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

document.querySelectorAll('.art-slot').forEach(slot => {
    slot.addEventListener('click', () => {
      const src = slot.getAttribute('data-img');
      if (!src) return; // no hacer nada si no hay imagen
      lightboxImg.src = src;
      lightbox.classList.add('open');
    });
});

document.getElementById('lightboxClose').addEventListener('click', () => {
    lightbox.classList.remove('open');
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('open');
});