function mostrar(id) {
  const cartas = document.querySelectorAll(".carta");

  cartas.forEach(c => {
    if (c.id === id) {
      c.style.display = "block";
    } else {
      c.style.display = "none";
    }
  });
}