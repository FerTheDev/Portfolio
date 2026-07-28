const profile = {
    name: "Fernanda Krokoscz",
    role: "Desenvolvedora Back-end .NET",
    location: "Curitiba, Brasil",
    availability: "Aberta a oportunidades",
    photo: "../../images/profile.jpeg",
    summary: "Transformo aprendizado em software: APIs organizadas, dados bem modelados e interfaces que resolvem problemas reais.",
    about: [
        "Sou desenvolvedora de software com foco em back-end e no ecossistema .NET. Tenho construído projetos completos para aprofundar arquitetura de APIs, persistência de dados e integração com interfaces web.",
        "Valorizo código claro, responsabilidade bem definida e evolução contínua. Cada projeto é uma oportunidade de transformar teoria em uma solução funcional e bem apresentada."
    ],
    skills: ["C#", ".NET 8", "ASP.NET Core", "PostgreSQL", "Entity Framework Core", "REST APIs", "HTML semântico", "CSS responsivo", "JavaScript", "Git", "Docker"],
    highlights: [
        { value: "C#", label: "linguagem principal" },
        { value: ".NET 8", label: "APIs modernas" },
        { value: "PostgreSQL", label: "dados relacionais" }
    ],
    links: [
        { label: "GitHub", href: "https://github.com/FerTheDev" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/fernanda-krokoscz-b96aba376/" }
    ],
    navigation: [
        { label: "Sobre", href: "#sobre" },
        { label: "Tecnologias", href: "#tecnologias" },
        { label: "Contato", href: "#contato" }
    ]
};

function ProfileHeader({ profile }) {
    return (
        React.createElement("header", { id: "topo", className: "profile-hero" },
            React.createElement("div", { className: "hero-copy" },
                React.createElement("p", { className: "eyebrow" }, profile.availability),
                React.createElement("h1", null, profile.name),
                React.createElement("p", { className: "role" }, profile.role),
                React.createElement("p", { className: "summary" }, profile.summary),
                React.createElement("div", { className: "actions" },
                    profile.links.map((link) =>
                        React.createElement("a", {
                            key: link.href,
                            className: "button",
                            href: link.href,
                            target: "_blank",
                            rel: "noopener noreferrer"
                        }, link.label)
                    )
                )
            ),
            React.createElement("figure", { className: "portrait" },
                React.createElement("img", { src: profile.photo, alt: `${profile.name}, desenvolvedora de software` }),
                React.createElement("figcaption", null,
                    React.createElement("strong", null, profile.name),
                    React.createElement("span", null, profile.location)
                )
            )
        )
    );
}

function HighlightList({ items }) {
    return (
        React.createElement("ul", { className: "highlights", "aria-label": "Principais competências" },
            items.map((item) =>
                React.createElement("li", { key: item.value },
                    React.createElement("strong", null, item.value),
                    React.createElement("span", null, item.label)
                )
            )
        )
    );
}

function AboutSection({ profile }) {
    return (
        React.createElement("section", { id: "sobre", className: "section two-column", "aria-labelledby": "about-title" },
            React.createElement("div", null,
                React.createElement("p", { className: "section-kicker" }, "Sobre mim"),
                React.createElement("h2", { id: "about-title" }, "Curiosidade que virou código")
            ),
            React.createElement("div", { className: "about-text" },
                profile.about.map((paragraph) =>
                    React.createElement("p", { key: paragraph }, paragraph)
                )
            )
        )
    );
}

function SkillsList({ skills }) {
    return (
        React.createElement("section", { id: "tecnologias", className: "section skills-section", "aria-labelledby": "skills-title" },
            React.createElement("div", null,
                React.createElement("p", { className: "section-kicker" }, "Tecnologias"),
                React.createElement("h2", { id: "skills-title" }, "Ferramentas para construir com qualidade")
            ),
            React.createElement("ul", { className: "skills-list" },
                skills.map((skill) =>
                    React.createElement("li", { key: skill }, skill)
                )
            )
        )
    );
}

function ProfilePage({ profile }) {
    return (
        React.createElement(React.Fragment, null,
            React.createElement("nav", { className: "topbar", "aria-label": "Navegação do perfil" },
                React.createElement("div", { className: "topbar-inner" },
                    React.createElement("a", { className: "brand", href: "#topo", "aria-label": "Ir para o início" }, "FK"),
                    React.createElement("ul", { className: "nav-list" },
                        profile.navigation.map((item) =>
                            React.createElement("li", { key: item.href },
                                React.createElement("a", { href: item.href }, item.label)
                            )
                        )
                    )
                )
            ),
            React.createElement("main", { className: "page-shell" },
                React.createElement(ProfileHeader, { profile }),
                React.createElement(HighlightList, { items: profile.highlights }),
                React.createElement(AboutSection, { profile }),
                React.createElement(SkillsList, { skills: profile.skills }),
                React.createElement("section", { id: "contato", className: "section contact-section", "aria-labelledby": "contact-title" },
                    React.createElement("p", { className: "section-kicker" }, "Contato"),
                    React.createElement("h2", { id: "contact-title" }, "Vamos conversar?"),
                    React.createElement("div", { className: "actions contact-actions" },
                        profile.links.map((link) =>
                            React.createElement("a", {
                                key: link.href,
                                className: "button",
                                href: link.href,
                                target: "_blank",
                                rel: "noopener noreferrer"
                            }, link.label)
                        )
                    )
                )
            )
        )
    );
}

ReactDOM.createRoot(document.querySelector("#root")).render(
    React.createElement(ProfilePage, { profile })
);
