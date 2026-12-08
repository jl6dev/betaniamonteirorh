
(() => {

    "use strict";

    const cfg = window.SITE_CONFIG || {};
    const current = document.body.dataset.page || "home";

    // ==================================
    // MENU PRINCIPAL
    // ==================================

    const navItems = [
        ["index.html", "Início", "home"],
        ["talentos.html", "Banco de talentos", "talentos"],
        ["carretas.html", "Carretas da Saúde", "carretas"],
        ["grupos.html", "Grupos médicos", "grupos"],
        ["estagio.html", "Estágio", "estagio"],
        ["servicos.html", "Serviços", "servicos"]
    ];

    const header = document.querySelector("#site-header");

    if (header) {

        header.innerHTML = `

            <div class="container nav">

                <a class="brand"
                   href="index.html"
                   aria-label="Betânia Monteiro RH - Início">

                    <span class="logo-slot">

                        <img
                            src="assets/logopng.jpeg"
                            alt="Betânia Monteiro RH">

                    </span>

                    <span class="brand-name" hidden>
                        BETÂNIA MONTEIRO RH
                    </span>

                </a>

                <button
                    class="menu-toggle"
                    type="button"
                    aria-label="Abrir menu"
                    aria-controls="main-nav"
                    aria-expanded="false">

                    ☰

                </button>

                <nav
                    class="navlinks"
                    id="main-nav"
                    aria-label="Menu principal">

                    ${navItems.map(([url, label, key]) => `

                        <a href="${url}"
                           class="${current === key ? "active" : ""}"
                           ${current === key ? 'aria-current="page"' : ""}>

                            ${label}

                        </a>

                    `).join("")}

                </nav>

            </div>

        `;

        const logo = header.querySelector(".logo-slot img");
        const fallback = header.querySelector(".brand-name");

        function showFallback() {

            logo.parentElement.hidden = true;
            fallback.hidden = false;

        }

        logo.addEventListener("error", showFallback);

        if (logo.complete && !logo.naturalWidth) {

            showFallback();

        }

        const toggle = header.querySelector(".menu-toggle");
        const nav = header.querySelector(".navlinks");

        function setMenu(open) {

            nav.classList.toggle("open", open);

            toggle.setAttribute(
                "aria-expanded",
                String(open)
            );

            toggle.setAttribute(
                "aria-label",
                open ? "Fechar menu" : "Abrir menu"
            );

            toggle.textContent = open ? "✕" : "☰";

        }

        toggle.addEventListener("click", () => {

            setMenu(!nav.classList.contains("open"));

        });

        nav.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                setMenu(false);

            });

        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {

                setMenu(false);

            }

        });

        document.addEventListener("click", event => {

            if (!header.contains(event.target)) {

                setMenu(false);

            }

        });

    }

    // ==================================
    // RODAPÉ
    // ==================================

    const footer = document.querySelector("#site-footer");

    if (footer) {

        footer.innerHTML = `

            <div class="container footer-inner">

                <div>

                    <strong>BETÂNIA MONTEIRO RH</strong>

                    <p>
                        Conectando Empresas a Talentos
                    </p>

                </div>

                <div>

                    © ${new Date().getFullYear()}
                    · Todos os direitos reservados

                </div>

            </div>

        `;

    }

    // ==================================
    // VALIDAÇÃO DE LINKS
    // ==================================

    function validURL(value) {

        try {

            const url = new URL(value);

            return url.protocol === "https:"
                ? url.href
                : "";

        } catch {

            return "";

        }

    }

    function validGroupURL(value) {

        try {

            const url = new URL(value);

            if (
                url.protocol === "https:" &&
                url.hostname === "chat.whatsapp.com" &&
                url.pathname.length > 1 &&
                !url.username &&
                !url.password
            ) {

                return url.href;

            }

            return "";

        } catch {

            return "";

        }

    }

    // ==================================
    // FORMULÁRIOS EXTERNOS
    // ==================================

    document.querySelectorAll("[data-form]").forEach(el => {

        const key = el.dataset.form;

        const url = validURL(
            (cfg.forms || {})[key]
        );

        if (url) {

            el.href = url;
            el.target = "_blank";
            el.rel = "noopener noreferrer";

        } else {

            el.href = "#";

            el.addEventListener("click", event => {

                event.preventDefault();

                alert(
                    "Formulário temporariamente indisponível."
                );

            });

        }

    });

    // ==================================
    // ATENDIMENTO PELO WHATSAPP
    // ==================================

    document.querySelectorAll("[data-whatsapp]").forEach(el => {

        el.addEventListener("click", event => {

            event.preventDefault();

            const phone = String(cfg.whatsapp || "")
                .replace(/\D/g, "");

            if (
                !/^\d{10,15}$/.test(phone) ||
                phone === "5581999999999"
            ) {

                alert(
                    "Atendimento temporariamente indisponível."
                );

                return;

            }

            const message = el.dataset.whatsapp || "";

            const url =
                `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

            window.open(
                url,
                "_blank",
                "noopener,noreferrer"
            );

        });

    });

    // ==================================
    // GRUPOS DE VAGAS MÉDICAS
    // ==================================

    const groupList = document.querySelector("#group-list");
    const groupEmpty = document.querySelector("#group-empty");

    if (groupList) {

        const groups = Array.isArray(cfg.grupos)
            ? cfg.grupos.filter(group =>
                group &&
                group.ativo !== false
            )
            : [];

        const regions = ["Norte", "Nordeste"];

        groupList.replaceChildren();

        regions.forEach(region => {

            const regionGroups = groups.filter(
                group => group.regiao === region
            );

            if (!regionGroups.length) return;

            const section = document.createElement("section");

            section.className = "region-section";

            const heading = document.createElement("div");

            heading.className = "region-heading";

            const title = document.createElement("h2");

            title.textContent = `Região ${region}`;

            const subtitle = document.createElement("p");

            subtitle.textContent =
                `Oportunidades médicas na região ${region}.`;

            heading.append(title, subtitle);

            const grid = document.createElement("div");

            grid.className = "medical-grid";

            regionGroups.forEach(group => {

                const card = document.createElement("article");

                card.className = "medical-card";

                const category = document.createElement("span");

                category.className = "medical-category";

                category.textContent = region.toUpperCase();

                const name = document.createElement("h3");

                name.textContent =
                    group.especialidade || group.nome;

                const description = document.createElement("p");

                description.textContent =
                    "Grupo exclusivo de divulgação de vagas e oportunidades médicas.";

                card.append(category, name, description);

                const url = validGroupURL(group.link);

                if (url) {

                    const link = document.createElement("a");

                    link.className = "medical-button";

                    link.href = url;

                    link.target = "_blank";

                    link.rel = "noopener noreferrer";

                    link.textContent =
                        "Participar do grupo ↗";

                    link.setAttribute(
                        "aria-label",
                        `Participar do grupo de ${group.especialidade || group.nome} — ${region}`
                    );

                    card.append(link);

                } else {

                    const unavailable =
                        document.createElement("button");

                    unavailable.type = "button";

                    unavailable.className =
                        "medical-button unavailable";

                    unavailable.textContent =
                        "Disponível em breve";

                    unavailable.disabled = true;

                    card.append(unavailable);

                }

                grid.append(card);

            });

            section.append(heading, grid);

            groupList.append(section);

        });

        if (groupEmpty) {

            groupEmpty.hidden =
                groupList.children.length > 0;

        }

    }

})();
