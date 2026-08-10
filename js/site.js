const projectsGrid = document.querySelector("#projects-grid");
const projectsStatus = document.querySelector("#projects-status");

document.querySelector("#current-year").textContent = new Date().getFullYear();

function safeUrl(value, allowRelative = false) {
    if (!value) return null;

    try {
        const url = new URL(value, window.location.origin);
        const isHttp = url.protocol === "http:" || url.protocol === "https:";
        const isSameOrigin = url.origin === window.location.origin;

        if (!isHttp || (!allowRelative && !value.startsWith("http"))) return null;
        if (allowRelative && !isSameOrigin && !value.startsWith("http")) return null;

        return url.href;
    } catch {
        return null;
    }
}

async function fetchJson(url) {
    const response = await fetch(url, {
        cache: "no-store",
        headers: { Accept: "application/json" }
    });

    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }

    return response.json();
}

async function fetchProjects() {
    const isStaticHosting = window.location.hostname.endsWith("github.io");

    if (!isStaticHosting) {
        try {
            return await fetchJson("/projects");
        } catch {
            // A versão estática continua disponível quando a API estiver offline.
        }
    }

    return fetchJson("./data/projects.json?v=20260810-miniapps");
}

function createExternalLink(label, href, className = "project-link") {
    const link = document.createElement("a");
    link.className = className;
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.append(document.createTextNode(label));

    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";
    link.append(" ", arrow);
    return link;
}

function createProjectVisual(project) {
    const visual = document.createElement("div");
    visual.className = "project-visual";

    const imageUrl = safeUrl(project.imageUrl, true);
    if (imageUrl) {
        const image = document.createElement("img");
        image.src = imageUrl;
        image.alt = `Prévia do projeto ${project.name}`;
        image.loading = "lazy";
        image.addEventListener("error", () => image.remove());
        visual.append(image);
    }

    const fallback = document.createElement("div");
    fallback.className = "project-fallback";
    fallback.setAttribute("aria-hidden", "true");
    fallback.append(
        Object.assign(document.createElement("span"), { textContent: "<" }),
        Object.assign(document.createElement("strong"), { textContent: project.name.slice(0, 2).toUpperCase() }),
        Object.assign(document.createElement("span"), { textContent: "/>" })
    );
    visual.append(fallback);

    if (project.featured) {
        const badge = document.createElement("span");
        badge.className = "featured-badge";
        badge.textContent = "Em destaque";
        visual.append(badge);
    }

    return visual;
}

function createProjectCard(project) {
    const card = document.createElement("article");
    card.className = "project-card";

    const content = document.createElement("div");
    content.className = "project-content";

    const title = document.createElement("h3");
    title.textContent = project.name || "Projeto sem título";

    const description = document.createElement("p");
    description.textContent = project.description || "Descrição em breve.";

    const technologies = document.createElement("ul");
    technologies.className = "project-technologies";
    technologies.setAttribute("aria-label", "Tecnologias utilizadas");
    for (const technology of project.techStack ?? []) {
        const item = document.createElement("li");
        item.textContent = technology;
        technologies.append(item);
    }

    const links = document.createElement("div");
    links.className = "project-links";
    const githubUrl = safeUrl(project.githubUrl);
    const liveUrl = safeUrl(project.liveUrl);
    if (githubUrl) links.append(createExternalLink("Código", githubUrl));
    if (liveUrl) links.append(createExternalLink("Demonstração", liveUrl));

    content.append(title, description, technologies, links);
    card.append(createProjectVisual(project), content);
    return card;
}

function showProjectsMessage(message, isError = false) {
    projectsGrid.hidden = true;
    projectsStatus.hidden = false;
    projectsStatus.classList.toggle("is-error", isError);
    projectsStatus.replaceChildren();

    const text = document.createElement("p");
    text.textContent = message;
    projectsStatus.append(text);

    if (isError) {
        const retry = document.createElement("button");
        retry.className = "button button-secondary";
        retry.type = "button";
        retry.textContent = "Tentar novamente";
        retry.addEventListener("click", loadProjects, { once: true });
        projectsStatus.append(retry);
    }
}

async function loadProjects() {
    projectsStatus.classList.remove("is-error");
    projectsStatus.hidden = false;
    projectsStatus.replaceChildren();
    const spinner = document.createElement("span");
    spinner.className = "spinner";
    spinner.setAttribute("aria-hidden", "true");
    projectsStatus.append(spinner, document.createTextNode("Carregando projetos..."));

    try {
        const projects = await fetchProjects();
        if (!Array.isArray(projects) || projects.length === 0) {
            showProjectsMessage("Novos projetos estão sendo preparados. Volte em breve!");
            return;
        }

        projectsGrid.replaceChildren(...projects.map(createProjectCard));
        projectsStatus.hidden = true;
        projectsGrid.hidden = false;
    } catch {
        showProjectsMessage("Não foi possível carregar os projetos agora.", true);
    }
}

async function loadProfileLinks() {
    try {
        const profile = await fetchJson("/profile");
        const githubUrl = safeUrl(profile.githubUrl);
        if (githubUrl) {
            document.querySelectorAll(".js-github-link").forEach(link => {
                link.href = githubUrl;
            });
        }

        const linkedInUrl = safeUrl(profile.linkedInUrl);
        const linkedInLink = document.querySelector("#linkedin-link");
        if (linkedInUrl) {
            linkedInLink.href = linkedInUrl;
            linkedInLink.hidden = false;
        }
    } catch {
        // The default GitHub URL remains available when profile configuration fails.
    }
}

loadProjects();
loadProfileLinks();
