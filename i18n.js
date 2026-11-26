/*
 * ============================================================
 *  LANGUAGE (EN / PT)
 * ============================================================
 *  Any element with data-i18n="key" gets its content replaced
 *  by the translation of the current language. If the element
 *  also has data-texto (hover effect on nav / buttons), it is
 *  updated too.
 *
 *  The chosen language is saved in localStorage, so it stays
 *  the same when navigating between pages.
 * ============================================================
 */

const LANG_KEY = "portfolio-lang"

const translations = {
    en: {
        // nav
        "nav.home":         "Home",
        "nav.about":        "About Me",
        "nav.projects":     "Projects",
        "nav.contacts":     "Contacts",
        "nav.back":         "← All projects",

        // cursor
        "cursor.view":      "VIEW PROJECT",

        // hero
        "hero.title":       "Full-Stack Web Developer.<br>UI/UX Designer.",

        // about
        "about.title":      "About Me",
        "box1":             "I’m Gabriel, a Full Stack Web Developer and UI/UX Design who builds fast, scalable, and immersive digital experiences by blending creativity with engineering precision.<br><br>I’m 19 years old, have a technical high school degree in IT, and I’m currently in my third semester of a Software Development degree (ADS).",
        "box2.title":       "Full Stack Development",
        "box2":             "Building scalable and high-performance web applications using Angular, Node.js, and TypeScript. Designing robust backend architectures with secure APIs, clean code practices, and efficient integration with MongoDB.",
        "box3.title":       "UI/UX Design & Frontend",
        "box3":             "Creating modern, responsive interfaces using CSS, with smooth animations powered by GSAP and visual design support in Photoshop. Focused on delivering intuitive, engaging, and visually consistent user experiences.",
        "box4.title":       "SaaS Platform Development",
        "box4":             "Developing end-to-end SaaS solutions with a focus on scalability, user management, and structured data handling using MongoDB. Emphasizing performance, security, and maintainability.",
        "box5.title":       "API & System Architecture",
        "box5":             "Designing and implementing robust APIs with Node.js and TypeScript, structuring efficient and well-organized systems. Strong focus on best practices, security, performance, and reliable data flow.",

        // projects
        "projects.title":       "Projects",
        "projects.subtitle":    "Selected works showcasing my approach to creativity, design and digital experiences.",

        // contact
        "contact.title":        "Let's work<br>together",
        "contact.subtitle":     "Contact Me",
        "contact.email":        "Email",
        "contact.phone":        "Cell Phone",
        "contact.rights":       "© 2026 Gabriel Dumont. All rights reserved.",

        // project page
        "project.label":        "Project",
        "project.type":         "Type",
        "project.role":         "Role",
        "project.stack":        "Stack",
        "project.integrations": "Integrations",
        "project.overview":     "Overview",
        "project.highlights":   "Highlights",
        "project.visit":        "Visit",
        "project.github":       "Github",
        "project.next":         "Next project",

        // page transition
        "transition.lang":      "English"
    },
    pt: {
        // nav
        "nav.home":         "Início",
        "nav.about":        "Sobre Mim",
        "nav.projects":     "Projetos",
        "nav.contacts":     "Contatos",
        "nav.back":         "← Todos os projetos",

        // cursor
        "cursor.view":      "VER PROJETO",

        // hero
        "hero.title":       "Desenvolvedor Web Full-Stack.<br>UI/UX Designer.",

        // about
        "about.title":      "Sobre Mim",
        "box1":             "Sou o Gabriel, Desenvolvedor Web Full Stack e UI/UX Designer, e crio experiências digitais rápidas, escaláveis e imersivas unindo criatividade e precisão de engenharia.<br><br>Tenho 19 anos, sou técnico em Informática e atualmente estou no terceiro semestre de Análise e Desenvolvimento de Sistemas (ADS).",
        "box2.title":       "Desenvolvimento Full Stack",
        "box2":             "Construo aplicações web escaláveis e de alta performance com Angular, Node.js e TypeScript. Projeto arquiteturas de back-end robustas, com APIs seguras, boas práticas de código e integração eficiente com MongoDB.",
        "box3.title":       "UI/UX Design & Front-end",
        "box3":             "Crio interfaces modernas e responsivas com CSS, animações fluidas com GSAP e apoio de design visual no Photoshop. Foco em entregar experiências intuitivas, envolventes e visualmente consistentes.",
        "box4.title":       "Desenvolvimento de Plataformas SaaS",
        "box4":             "Desenvolvo soluções SaaS de ponta a ponta com foco em escalabilidade, gestão de usuários e organização de dados com MongoDB. Prezo por performance, segurança e facilidade de manutenção.",
        "box5.title":       "APIs & Arquitetura de Sistemas",
        "box5":             "Projeto e implemento APIs robustas com Node.js e TypeScript, estruturando sistemas eficientes e bem organizados. Foco em boas práticas, segurança, performance e um fluxo de dados confiável.",

        // projects
        "projects.title":       "Projetos",
        "projects.subtitle":    "Trabalhos selecionados que mostram minha abordagem de criatividade, design e experiências digitais.",

        // contact
        "contact.title":        "Vamos trabalhar<br>juntos",
        "contact.subtitle":     "Fale Comigo",
        "contact.email":        "Email",
        "contact.phone":        "Celular",
        "contact.rights":       "© 2026 Gabriel Dumont. Todos os direitos reservados.",

        // project page
        "project.label":        "Projeto",
        "project.type":         "Tipo",
        "project.role":         "Função",
        "project.stack":        "Stack",
        "project.integrations": "Integrações",
        "project.overview":     "Visão Geral",
        "project.highlights":   "Destaques",
        "project.visit":        "Visitar",
        "project.github":       "Github",
        "project.next":         "Próximo projeto",

        // page transition
        "transition.lang":      "Português"
    }
}

function getLang() {
    let lang = "en"
    try {
        lang = localStorage.getItem(LANG_KEY) || "en"
    } catch (e) {}
    return translations[lang] ? lang : "en"
}

function setLang(lang) {
    try {
        localStorage.setItem(LANG_KEY, lang)
    } catch (e) {}
}

function t(key) {
    const lang = getLang()
    return (translations[lang] && translations[lang][key]) ?? translations.en[key] ?? key
}

function applyTranslations(root = document) {
    document.documentElement.lang = getLang() === "pt" ? "pt-BR" : "en"

    root.querySelectorAll("[data-i18n]").forEach(el => {
        const text = t(el.dataset.i18n)
        el.innerHTML = text
        if (el.hasAttribute("data-texto")) {
            el.setAttribute("data-texto", text)
        }
    })

    // cursor text (keeps the arrow icon)
    const cursorText = document.querySelector("#cursor p")
    if (cursorText && cursorText.firstChild && cursorText.firstChild.nodeType === Node.TEXT_NODE) {
        cursorText.firstChild.textContent = t("cursor.view") + " "
    }
}

// The language button reloads the page (behind the page transition)
// so every animation is recalculated with the new texts.
function toggleLang() {
    const next = getLang() === "en" ? "pt" : "en"
    setLang(next)

    const label = translations[next]["transition.lang"]
    if (typeof navigateTo === "function") {
        navigateTo(window.location.href, label, { keepScroll: true })
    } else {
        window.location.reload()
    }
}

// Runs right away (scripts are at the end of <body>), before the page
// scripts split the titles into <span> for the animations.
applyTranslations()

document.querySelectorAll("nav button").forEach(button => {
    button.addEventListener("click", toggleLang)
})
