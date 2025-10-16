document.addEventListener('DOMContentLoaded', () => {
  const numberOfImages = 12; 
  const galleryGrid = document.querySelector('.gallery-grid');

  if (galleryGrid) {
    for (let i = 1; i <= numberOfImages; i++) {
      const img = document.createElement('img');
      img.src = `assets/gallery${i}.jpg`;
      img.alt = `Dish ${i}`;
      galleryGrid.appendChild(img);
    }
  }
});


document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const msg = document.getElementById("contact-msg");

  form.addEventListener("submit", (e) => {
    e.preventDefault(); 
    msg.classList.remove("msg-hidden");
    msg.classList.add("msg-visible");

    form.reset();

    setTimeout(() => {
      msg.classList.remove("msg-visible");
      msg.classList.add("msg-hidden");
    }, 3000);
  });
});
