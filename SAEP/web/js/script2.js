async function carregarProdutos() {
  const token = localStorage.getItem("token");

  if (!token) {
    alert("Você precisa fazer login!");
    window.location.href = "index.html";
    return;
  }

  const response = await fetch("http://localhost:3000/produtos", {
    method: "GET",
    headers: {
      "Authorization": "Bearer " + token,
      "Content-Type": "application/json"
    }
  });

  const data = await response.json();

  if (!response.ok) {
    alert("Erro: " + (data.error || "Falha no servidor"));
    return;
  }

  const produtos = data;

  // ORDENAR (só funciona se produtos for array)
  produtos.sort((a, b) => a.nome.localeCompare(b.nome));

  const select = document.getElementById("produto");
  select.innerHTML = "";

  produtos.forEach(p => {
    const opt = document.createElement("option");
    opt.value = p.id;
    opt.textContent = p.nome;
    select.appendChild(opt);
  });
}

async function registrar() {
  const token = localStorage.getItem("token");

  const body = {
    produtoId: Number(document.getElementById("produto").value),
    tipo: document.getElementById("tipo").value,
    quantidade: Number(document.getElementById("quantidade").value),
    data: new Date(document.getElementById("data").value).toISOString()
  };

  const response = await fetch("http://localhost:3000/movimentacoes", {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + token,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(body)
  });

  const result = await response.json();

  if (!response.ok) {
    alert("Erro: " + (result.error || "Falha ao registrar movimentação"));
    return;
  }

  alert("Movimentação registrada com sucesso!");
}

function voltar() {
  window.location.href = "./home.html";
}

carregarProdutos();
