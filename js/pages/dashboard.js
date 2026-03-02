import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { auth } from "./firebase.js";

const ctx = document.getElementById("graficoDespesas");

let despesas = [];

onAuthStateChanged(auth, (user) => {
  if (!user) {
    window.location.href = "login.html";
  }
});

document.getElementById("logout").addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "login.html";
});

const grafico = new Chart(ctx, {
  type: "bar",
  data: {
    labels: [],
    datasets: [{
      label: "Despesas",
      data: [],
    }]
  }
});

document.getElementById("adicionar").addEventListener("click", () => {
  const desc = document.getElementById("descricao").value;
  const valor = parseFloat(document.getElementById("valor").value);

  if (!desc || !valor) return;

  despesas.push({ desc, valor });

  grafico.data.labels.push(desc);
  grafico.data.datasets[0].data.push(valor);
  grafico.update();
});