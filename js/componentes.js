async function carregarComponente(selector, arquivo) {
    const elemento = document.querySelector(seletor);
    if (!elemento) return;
    try {
      const resposta = await fetch(arquivo);
      if (!resposta.ok) {
        throw new Error(`Erro ao carregar ${arquivo}. Status: ${resposta.status}`);
      }

      const conteudo = await resposta.text();
      elemento.innerHTML = conteudo;
    } catch (erro) {
        console.error(`Erro ao carregar o componente ${seletor}:`,);
    }
  }

document.addEventListener("DOMContentLoaded", () => {
  carregarComponente("#cabecalho", "componentes/cabecalho.html");
  carregarComponente("#rodape", "componentes/rodape.html");
});
