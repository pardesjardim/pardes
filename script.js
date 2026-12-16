const NUMERO_WHATSAPP = "5584981436968";

const MENSAGEM = "Olá! Vi o site do Pardes e gostaria de saber mais.";

const botoesWhatsapp = document.querySelectorAll(".link-whatsapp");

botoesWhatsapp.forEach(function (botao) {

  const mensagem = botao.dataset.mensagem || MENSAGEM;

  botao.href = "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(mensagem);
  botao.target = "_blank";
  botao.rel = "noopener";
});

document.documentElement.classList.add("js");

const itensParaAparecer = document.querySelectorAll(".aparece");

const observador = new IntersectionObserver(
  function (entradas) {
    entradas.forEach(function (entrada) {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("visivel");
        observador.unobserve(entrada.target);
      }
    });
  },
  { threshold: 0.2 }
);

itensParaAparecer.forEach(function (item) {
  observador.observe(item);
});

const botoesFiltro = document.querySelectorAll(".filtro");
const itensAcervo = document.querySelectorAll("#acervo-grade li");
const contagem = document.getElementById("acervo-contagem");

function filtrar(categoria) {
  let quantos = 0;

  itensAcervo.forEach(function (item) {
    const aparece = categoria === "todos" || item.dataset.categoria === categoria;
    item.hidden = !aparece;
    if (aparece) {
      quantos = quantos + 1;
    }
  });

  contagem.textContent = quantos + (quantos === 1 ? " item" : " itens");
}

botoesFiltro.forEach(function (botao) {
  botao.addEventListener("click", function () {

    botoesFiltro.forEach(function (outro) {
      outro.classList.remove("ativo");
      outro.setAttribute("aria-pressed", "false");
    });
    botao.classList.add("ativo");
    botao.setAttribute("aria-pressed", "true");

    filtrar(botao.dataset.filtro);
  });
});

const janela = document.getElementById("ampliada");
const fotoAmpliada = document.getElementById("ampliada-img");
const legendaAmpliada = document.getElementById("ampliada-legenda");
let posicaoAtual = 0;
let grupoAtual = null;

function fotosVisiveis() {
  return Array.from(grupoAtual.querySelectorAll(".abre-foto")).filter(function (foto) {
    return !foto.closest("[hidden]");
  });
}

function mostrarFoto(posicao) {
  const fotos = fotosVisiveis();
  posicaoAtual = (posicao + fotos.length) % fotos.length;

  const foto = fotos[posicaoAtual];
  fotoAmpliada.src = foto.href;
  fotoAmpliada.alt = foto.dataset.legenda;
  legendaAmpliada.textContent = foto.dataset.legenda;
}

if (typeof janela.showModal === "function") {
  document.querySelectorAll(".abre-foto").forEach(function (link) {
    link.addEventListener("click", function (evento) {
      evento.preventDefault();
      grupoAtual = link.closest(".grupo-fotos");
      mostrarFoto(fotosVisiveis().indexOf(link));
      janela.showModal();
    });
  });

  document.getElementById("ampliada-anterior").addEventListener("click", function () {
    mostrarFoto(posicaoAtual - 1);
  });

  document.getElementById("ampliada-proxima").addEventListener("click", function () {
    mostrarFoto(posicaoAtual + 1);
  });

  document.getElementById("ampliada-fechar").addEventListener("click", function () {
    janela.close();
  });

  janela.addEventListener("click", function (evento) {
    if (evento.target === janela) {
      janela.close();
    }
  });

  janela.addEventListener("keydown", function (evento) {
    if (evento.key === "ArrowLeft") {
      mostrarFoto(posicaoAtual - 1);
    }
    if (evento.key === "ArrowRight") {
      mostrarFoto(posicaoAtual + 1);
    }
  });
}

document.getElementById("ano").textContent = new Date().getFullYear();
