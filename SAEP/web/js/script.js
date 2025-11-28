async function listar() {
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

  // Se deu erro, mostra e para tudo
  if (!response.ok) {
    const erro = await response.json();
    console.error("Erro:", erro);
    alert("Erro ao carregar produtos: " + (erro.error || response.status));
    return;
  }

  const produtos = await response.json();

  const tabela = document.getElementById("lista-produtos");
  tabela.innerHTML = ""; // limpa

  produtos.forEach(p => {
    const linha = `
      <tr>
        <td>${p.id}</td>
        <td>${p.nome}</td>
        <td>${p.quantidade}</td>
        <td>${p.minimoEstoque}</td>
        <td>
          <button onclick="detalhes(${p.id})">Detalhes</button>
        </td>
      </tr>`;

    tabela.innerHTML += linha;
  });
}

listar();
