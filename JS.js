// Topo: ganha fundo ao rolar a página
const topo = document.querySelector(".topo");

function atualizarTopo() {
    topo.classList.toggle("rolou", window.scrollY > 10);
}

window.addEventListener("scroll", atualizarTopo, { passive: true });
atualizarTopo();

// Menu no celular
const botaoMenu = document.querySelector(".menu-botao");
const menu = document.querySelector(".menu");

function alternarMenu(abrir) {
    menu.classList.toggle("aberto", abrir);
    botaoMenu.setAttribute("aria-expanded", String(abrir));
}

botaoMenu.addEventListener("click", () => {
    alternarMenu(!menu.classList.contains("aberto"));
});

// Fecha o menu ao clicar em um link
menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => alternarMenu(false));
});

// Fecha o menu com a tecla Esc
document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") alternarMenu(false);
});

// Cartão da logo: inclina levemente seguindo o mouse
const cartaoLogo = document.getElementById("logoCard");
const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const temMouse = window.matchMedia("(hover: hover)").matches;

if (cartaoLogo && temMouse && !semMovimento) {
    const inclinacaoMaxima = 6; // graus

    cartaoLogo.addEventListener("pointermove", (evento) => {
        const area = cartaoLogo.getBoundingClientRect();
        const x = (evento.clientX - area.left) / area.width - 0.5;
        const y = (evento.clientY - area.top) / area.height - 0.5;

        cartaoLogo.style.setProperty("--ry", `${x * inclinacaoMaxima * 2}deg`);
        cartaoLogo.style.setProperty("--rx", `${-y * inclinacaoMaxima * 2}deg`);
    });

    cartaoLogo.addEventListener("pointerleave", () => {
        cartaoLogo.style.setProperty("--rx", "0deg");
        cartaoLogo.style.setProperty("--ry", "0deg");
    });
}

// formulário de contato: envia sem recarregar a página
const formulario = document.getElementById("formContato");

if (formulario) {
    const aviso = document.getElementById("formStatus");
    const botaoEnviar = formulario.querySelector("button[type='submit']");

    formulario.addEventListener("submit", async (evento) => {
        evento.preventDefault();

        botaoEnviar.disabled = true;
        aviso.className = "form-status";
        aviso.textContent = "Enviando...";

        try {
            const resposta = await fetch(formulario.action, {
                method: formulario.method,
                body: new FormData(formulario),
                headers: { Accept: "application/json" },
            });

            if (!resposta.ok) throw new Error("Falha no envio");

            formulario.reset();
            aviso.classList.add("form-status--ok");
            aviso.textContent = "Recebemos o seu pedido e entraremos em contato por e-mail.";
        } catch (erro) {
            aviso.classList.add("form-status--erro");
            aviso.textContent = "Não foi possível enviar agora. Tente novamente em instantes.";
        } finally {
            botaoEnviar.disabled = false;
        }
    });
}