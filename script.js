// ----------------------
// MENU HAMBURGUER RESPONSIVO COM X ANIMADO
// ----------------------
const hamburger = document.getElementById("hamburger");
const menu = document.querySelector(".menu");
const menuLinks = document.querySelectorAll(".menu a");

function toggleMenu() {
    hamburger.classList.toggle("active");
    menu.classList.toggle("show-menu");
}

hamburger.addEventListener("click", toggleMenu);

menuLinks.forEach(link => link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    menu.classList.remove("show-menu");
}));

document.addEventListener("click", (event) => {
    const clickForaMenu = !menu.contains(event.target) && !hamburger.contains(event.target);
    if (clickForaMenu && menu.classList.contains("show-menu")) {
        hamburger.classList.remove("active");
        menu.classList.remove("show-menu");
    }
});

// ----------------------
// RASTREAMENTO DE PACOTES
// ----------------------
const bancoRastreamento = {
    "VL123": { historico: [
        { status: "🚛 Coletado", local: "Serra, ES" },
        { status: "📦 Em Transporte", local: "Rio de Janeiro, RJ" },
        { status: "🚚 Saiu para Entrega", local: "Petropólis, RJ" },
        { status: "✅ Entregue", local: "Niterói, RJ" }
    ]},
    "VL456": { historico: [
        { status: "🚛 Coletado", local: "Serra, ES" },
        { status: "📦 Em Transporte", local: "Serra, ES" },
        { status: "🚚 Saiu para Entrega", local: "Vitória, ES" },
        { status: "✅ Entregue", local: "Guarapari, ES" }
    ]},
    "VL789": { historico: [
        { status: "🚛 Coletado", local: "Rio de Janeiro, RJ" },
        { status: "📦 Em Transporte", local: "Cabo Frio, RJ" },
        { status: "🚚 Saiu para Entrega", local: "Serra, ES" },
        { status: "✅ Entregue", local: "Vila Velha, ES" }
    ]},
    "VL000": { historico: [
        { status: "✅ Entregue", local: " Duque de Caxias, RJ" }
    ]}
};

function rastrear() {
    const codigo = document.getElementById("codigo").value.toUpperCase().trim();
    const resultado = document.getElementById("resultado");
    resultado.innerHTML = "";

    if (!codigo) {
        resultado.innerHTML = "<p style='color:red;'>❌ Informe um código válido.</p>";
        return;
    }

    if (bancoRastreamento[codigo]) {
        const dados = bancoRastreamento[codigo];

        const entrega = document.createElement("p");
        entrega.innerHTML = `📍 <strong>Local de Entrega:</strong> ${dados.historico[dados.historico.length - 1].local}`;
        entrega.style.marginBottom = "15px";
        resultado.appendChild(entrega);

        let statusAtual = 0;
        if(codigo === "VL123") statusAtual = 2;
        else if(codigo === "VL456") statusAtual = 1;
        else if(codigo === "VL789") statusAtual = 2;

        dados.historico.forEach((item, index) => {
            const div = document.createElement("div");
            div.classList.add("item");
            if(index === statusAtual) div.classList.add("atual");
            else if(index < statusAtual) div.classList.add("concluido");
            else div.classList.add("futuro");
            div.innerHTML = `<strong>${item.status}</strong> — ${item.local}`;
            resultado.appendChild(div);
        });

        salvarHistorico(codigo);
        carregarHistorico();
    } else {
        resultado.innerHTML = "<p style='color:orange;'>⚠️ Código não encontrado.</p>";
    }
}

// ----------------------
// HISTÓRICO LOCALSTORAGE
// ----------------------
function salvarHistorico(codigo) {
    let historico = JSON.parse(localStorage.getItem("vixlog_historico")) || [];
    if (!historico.includes(codigo)) {
        historico.unshift(codigo);
        if (historico.length > 5) historico.pop();
        localStorage.setItem("vixlog_historico", JSON.stringify(historico));
    }
}

function carregarHistorico() {
    const lista = document.getElementById("lista-historico");
    if (!lista) return;
    lista.innerHTML = "";

    const historico = JSON.parse(localStorage.getItem("vixlog_historico")) || [];
    historico.forEach(codigo => {
        const li = document.createElement("li");
        li.innerText = codigo;
        lista.appendChild(li);
    });
}

// ----------------------
// TOAST
// ----------------------
function enviarMensagem(event) {
    event.preventDefault();
    mostrarToast("✅ Mensagem enviada com sucesso! Nossa equipe entrará em contato.");
    event.target.reset();
}

function mostrarToast(mensagem) {
    const toast = document.createElement("div");
    toast.classList.add("toast");
    toast.textContent = mensagem;
    document.body.appendChild(toast);

    setTimeout(() => toast.classList.add("show"), 50);
    setTimeout(() => toast.classList.remove("show"), 4000);
    setTimeout(() => document.body.removeChild(toast), 4500);
}

// ----------------------
// EVENTO AO CARREGAR
// ----------------------
window.addEventListener("load", () => {
    carregarHistorico();
    const botaoRastrear = document.getElementById("botao-rastrear");
    if (botaoRastrear) botaoRastrear.addEventListener("click", rastrear);
});

// ----------------------
// ACCORDION - VAGAS (UMA ABERTA)
// ----------------------
document.querySelectorAll(".vaga-grupo h3").forEach(titulo => {
    titulo.addEventListener("click", () => {
        const atual = titulo.parentElement;
        document.querySelectorAll(".vaga-grupo").forEach(g => {
            if (g !== atual) g.classList.remove("ativo");
        });
        atual.classList.toggle("ativo");
    });
});

// ----------------------
// MODAL DE CANDIDATURA
// ----------------------
const modal = document.getElementById("modal");
const fecharModal = document.querySelector(".fechar");
const inputVaga = document.getElementById("vagaSelecionada");

document.querySelectorAll(".btn-vaga").forEach(botao => {
    botao.addEventListener("click", (e) => {
        e.stopPropagation();
        const vaga = botao.parentElement.childNodes[0].textContent.trim();
        inputVaga.value = vaga;
        modal.classList.add("show");
    });
});

if (fecharModal) {
    fecharModal.addEventListener("click", () => modal.classList.remove("show"));
}

if (modal) {
    modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.remove("show");
    });
}

const form = document.getElementById("form-candidatura");
if (form) {
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        modal.classList.remove("show");
        mostrarToast("📨 Candidatura enviada com sucesso!");
        form.reset();
    });
}

const slides = document.querySelectorAll('.slider img');
const dotsContainer = document.querySelector('.dots');

let index = 0;

// criar bolinhas
slides.forEach((slide, i) => {
    const dot = document.createElement('span');
    if(i === 0) dot.classList.add('active');
    dotsContainer.appendChild(dot);

    dot.addEventListener('click', () => {
        index = i;
        showSlide();
    });
});

const dots = document.querySelectorAll('.dots span');

function showSlide(){
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    slides[index].classList.add('active');
    dots[index].classList.add('active');
}

function nextSlide(){
    index = (index + 1) % slides.length;
    showSlide();
}

setInterval(nextSlide, 4000);

window.addEventListener("scroll", () => {
    const header = document.querySelector(".header");

    if (window.scrollY > 20) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});
