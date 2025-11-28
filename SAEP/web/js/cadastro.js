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

  // Tratamento de erro
  const data = await response.json();
  
  if (!response.ok) {
    alert("Erro: " + (data.error || "Falha no servidor"));
    return;
  }

  const produtos = data;
  const tabela = document.getElementById("tabela");
  tabela.innerHTML = "";

  produtos.forEach(p => {
    const linha = `
      <tr>
        <td>${p.id}</td>
        <td>${p.nome}</td>
        <td>${p.custo}</td>
        <td>${p.quantidade}</td>
        <td>${p.minimoEstoque}</td>
        <td><button onclick="editar(${p.id})">Editar</button></td>
      </tr>
    `;
    tabela.innerHTML += linha;
  });
}

function voltar() {
  window.location.href = "./home.html";
}

listar();
