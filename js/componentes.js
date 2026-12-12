<script>
  async function carregarComponente(selector, arquivo) {
    const elemento = document.querySelector(seletor);
    if (!elemento) return;
    try {
      const resposta = await fetch(arquivo);
      if (!resposta.ok) {
        throw new Error(`Erro ao carregar ${arquivo}`);
      }
      elemento.innerHTML = await resposta.text();
    } catch (erro) {
      console.error(erro);
    }
  }

document.addEventListener("DOMContentLoaded", () => {
  carregarComponente("#cabecalho", "componentes/cabecalho.html");
  carregarComponente("#rodape", "componentes/rodape.html");
});
</script>
