async function login() {
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;

  try {
    const response = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, senha })
    });

    const data = await response.json();

    if (!response.ok) {
      alert("Erro: " + (data.error || "Falha no login"));
      return;
    }

    // Salva o token
    localStorage.setItem("token", data.token);

    // Redireciona
    window.location.href = "home.html";

  } catch (erro) {
    console.error("Erro inesperado:", erro);
    alert("Erro ao fazer login. Verifique o console.");
  }
}
