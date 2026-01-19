
document.getElementById("btnCalcular").addEventListener("click", calcularTotal);

function calcularTotal() {
  let total = 0;

  const items = document.querySelectorAll("#listaPizza li");

  items.forEach(item => {
    const precio = Number(item.querySelector(".precio")dataset.precio);
    const cantidad = Number(item.querySelector(".cantidad").value);

    total += precio * cantidad;
  });

  document.getElementById("total").textContent = `Total: $${total}`;
}
<script>
document.getElementById("btnCalcular").addEventListener("click", calcularTotal);

function calcularTotal() {
  let total = 0;

  const items = document.querySelectorAll("#listaPizza li");

  items.forEach(item => {
    const precio = Number(item.querySelector(".precio").dataset.precio);
    const cantidad = Number(item.querySelector(".cantidad").value);

    total += precio * cantidad;
  });

  document.getElementById("total").textContent = `Total: $${total}`;
}
</script>