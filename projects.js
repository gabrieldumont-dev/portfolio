/*
 * ============================================================
 *  PROJECTS
 * ============================================================
 *  To add a new project, just add a new object to this array.
 *  It will automatically show up on index.html and get its own
 *  page at project.html?project=<slug>.
 *
 *  Fields:
 *    title        -> project name (the slug for the URL is generated from it)
 *    cardTitle    -> (optional) title used on the index card. Use <br> to break lines.
 *                    If omitted, the first space of the title becomes a line break.
 *    cover        -> (optional) number of the image used as cover (default: 1)
 *    description, overview, highlights, type, role -> texts in English
 *    pt           -> same texts in Portuguese (if something is missing, English is used)
 *    stack, integrations -> lists (if integrations is empty, the block is hidden)
 *    url, github  -> links (if empty, the button is hidden)
 *    caminho      -> folder with the images (1.png, 2.png ... and c-1.png, c-2.png ... for mobile)
 *    total        -> number of desktop images (1.png ... N.png)
 * ============================================================
 */

const projectsJSON = [
    {
        title: "SocIA",
        description: "A SaaS that uses AI to create posts, carousels and captions and publishes them straight to Instagram.",
        overview: "SocIA puts a business's Instagram on autopilot: from the idea to the published post. The user registers their business, products and services, and the platform uses artificial intelligence to generate artwork, carousels and captions that match the brand.<br><br>Connected through the official Instagram API, posts can be published instantly or scheduled. The platform runs on a coin-based model with packages, giving the user full control over how much content is produced every month.",
        highlights: [
            "AI-generated artwork, carousels and captions",
            "Direct publishing and scheduling via the official Instagram API",
            "Custom styles, color palettes, formats (feed / story) and themes",
            "Dashboard with monthly calendar, post history and most used themes",
            "Coin system with plans and transaction history"
        ],
        type: "SaaS Platform",
        role: "Full-Stack Development & UI/UX",
        pt: {
            description: "Um SaaS que usa IA para criar posts, carrosséis e legendas e publicá-los direto no Instagram.",
            overview: "O SocIA coloca o Instagram de um negócio no piloto automático: da ideia ao post publicado. O usuário cadastra sua empresa, produtos e serviços, e a plataforma usa inteligência artificial para gerar artes, carrosséis e legendas alinhados à marca.<br><br>Conectado pela API oficial do Instagram, os posts podem ser publicados na hora ou agendados. A plataforma funciona com um modelo de moedas em pacotes, dando ao usuário controle total sobre quanto conteúdo é produzido por mês.",
            highlights: [
                "Artes, carrosséis e legendas gerados com IA",
                "Publicação direta e agendamento pela API oficial do Instagram",
                "Estilos, paletas de cores, formatos (feed / story) e temas personalizados",
                "Dashboard com calendário mensal, histórico de posts e temas mais usados",
                "Sistema de moedas com planos e histórico de transações"
            ],
            type: "Plataforma SaaS",
            role: "Desenvolvimento Full-Stack & UI/UX"
        },
        stack: [
            "Angular", "Node.js", "TypeScript", "MongoDB"
        ],
        integrations: [
            "Instagram API", "OpenAI", "Amazon AWS", "Google OAuth", "Gateway Mercado Pago"
        ],
        url: "sociagestao.com.br",
        github: "",
        caminho: "assets/imgs/projects/SocIA/",
        total: 5
    },
    {
        title: "Valentina Piaz",
        description: "Personal website for drift driver Valentina Piaz, telling her career, achievements and partnerships.",
        overview: "A bold, high-energy website built for Valentina Piaz (VR45), a young drift driver and official BMW ambassador. The goal was to translate the speed and personality of the sport into a visual identity full of motion.<br><br>The site presents her career through an interactive timeline, a photo gallery, her partnership with BMW and the machines she drives, with full support for Portuguese and English.",
        highlights: [
            "Career timeline with milestones and titles",
            "Section dedicated to the BMW ambassadorship",
            "Scroll-driven animations with GSAP",
            "Bilingual content (EN / PT)",
            "Links to all her social networks"
        ],
        type: "Personal Website",
        role: "UI/UX Design & Front-End",
        pt: {
            description: "Site pessoal da piloto de drift Valentina Piaz, contando sua carreira, conquistas e parcerias.",
            overview: "Um site ousado e cheio de energia feito para Valentina Piaz (VR45), jovem piloto de drift e embaixadora oficial da BMW. O objetivo foi traduzir a velocidade e a personalidade do esporte em uma identidade visual cheia de movimento.<br><br>O site apresenta sua trajetória com uma linha do tempo interativa, galeria de fotos, a parceria com a BMW e as máquinas que ela pilota, com suporte completo a português e inglês.",
            highlights: [
                "Linha do tempo da carreira com marcos e títulos",
                "Seção dedicada à parceria como embaixadora BMW",
                "Animações guiadas pelo scroll com GSAP",
                "Conteúdo bilíngue (EN / PT)",
                "Links para todas as redes sociais"
            ],
            type: "Site Pessoal",
            role: "UI/UX Design & Front-End"
        },
        stack: [
            "HTML", "CSS", "JavaScript", "GSAP"
        ],
        integrations: [],
        url: "https://valentinapiaz.netlify.app",
        github: "https://github.com/gabrieldumont-dev/valentina-piaz",
        caminho: "assets/imgs/projects/Valentina Piaz/",
        total: 5
    },
    {
        title: "CardaPíu",
        description: "Digital menu and order management system for restaurants and delivery businesses.",
        overview: "CardaPíu gives restaurants their own online menu and a complete panel to manage the business. Customers browse the menu, pick add-ons and place orders, while the store follows everything in real time.<br><br>On the admin side, the owner manages orders by status, products, categories, add-ons, stock and coupons, sets up opening hours, payment methods and delivery options, and tracks revenue on a sales dashboard.",
        highlights: [
            "Public menu with shopping bag and delivery fee calculation",
            "Order management by status (new, preparing, out for delivery, done)",
            "Products with ingredients, options and add-ons",
            "Stock control and discount coupons",
            "Sales dashboard with monthly charts"
        ],
        type: "SaaS · Digital Menu & Orders",
        role: "Full-Stack Development & UI/UX",
        pt: {
            description: "Cardápio digital e sistema de gestão de pedidos para restaurantes e deliveries.",
            overview: "O CardaPíu dá aos restaurantes um cardápio online próprio e um painel completo para gerenciar o negócio. Os clientes navegam pelo cardápio, escolhem adicionais e fazem pedidos, enquanto a loja acompanha tudo em tempo real.<br><br>No painel administrativo, o dono gerencia pedidos por status, produtos, categorias, adicionais, estoque e cupons, configura horários de funcionamento, formas de pagamento e opções de entrega, e acompanha o faturamento em um dashboard de vendas.",
            highlights: [
                "Cardápio público com sacola e cálculo de taxa de entrega",
                "Gestão de pedidos por status (novo, em preparo, saiu para entrega, concluído)",
                "Produtos com ingredientes, opções e adicionais",
                "Controle de estoque e cupons de desconto",
                "Dashboard de vendas com gráficos mensais"
            ],
            type: "SaaS · Cardápio Digital & Pedidos",
            role: "Desenvolvimento Full-Stack & UI/UX"
        },
        stack: [
            "Angular", "Node.js", "TypeScript", "MongoDB"
        ],
        integrations: [],
        url: "",
        github: "https://github.com/gabrieldumont-dev/cardapiu",
        caminho: "assets/imgs/projects/CardaPíu/",
        total: 6
    },
    {
        title: "Lojx",
        description: "Landing page for a SaaS that organizes the customer service queue of retail stores.",
        overview: "Lojx is a SaaS that puts retail sales teams in order of arrival: each salesperson registers their attendances with one click, and the store manager gets dashboards per salesperson and per store unit.<br><br>The landing page was designed to explain the product quickly and convert visitors into accounts, with a dark, glassy visual language, clear benefits, use cases and a strong call to action.",
        highlights: [
            "Hero with a clear value proposition, pricing and call to action",
            "Feature cards: smart queue, dashboards, quick registration and peak hours",
            "Use cases section showing who Lojx is made for",
            "Modules explained: attendance app, performance dashboard and ERP integration",
            "Dark, glassy interface with blur effects and scroll animations"
        ],
        type: "Landing Page",
        role: "UI/UX Design & Front-End",
        pt: {
            description: "Landing page de um SaaS que organiza a fila de atendimento de lojas de varejo.",
            overview: "O Lojx é um SaaS que coloca as equipes de vendas do varejo em ordem de chegada: cada vendedor registra seus atendimentos com um clique, e o gestor da loja acompanha dashboards por vendedor e por unidade.<br><br>A landing page foi pensada para explicar o produto rapidamente e converter visitantes em contas, com uma linguagem visual escura e translúcida, benefícios claros, casos de uso e uma chamada para ação forte.",
            highlights: [
                "Hero com proposta de valor clara, preço e chamada para ação",
                "Cards de funcionalidades: fila inteligente, dashboards, registro rápido e horários de pico",
                "Seção de casos de uso mostrando para quem o Lojx é feito",
                "Módulos explicados: app de atendimento, dashboard de desempenho e integração com ERP",
                "Interface escura e translúcida com efeitos de blur e animações no scroll"
            ],
            type: "Landing Page",
            role: "UI/UX Design & Front-End"
        },
        stack: [
            "HTML", "CSS", "JavaScript", "GSAP"
        ],
        integrations: [],
        url: "",
        github: "https://github.com/gabrieldumont-dev/lojx",
        caminho: "assets/imgs/projects/Lojx/",
        total: 5
    },
    {
        title: "Figurinhas do Hexa",
        cardTitle: "Figurinhas do Hexa",
        description: "A web app to track your 2026 World Cup sticker album and trade duplicates with other collectors using a unique code.",
        overview: "Figurinhas do Hexa helps collectors complete the 2026 World Cup album. The user marks, team by team, which stickers they already have and which ones are duplicates, and always knows how far the album is from being complete.<br><br>Each user gets a unique code. To trade, just enter another collector's code: the system crosses both collections and shows exactly which stickers each one needs from the other, making trades fast and fair.",
        highlights: [
            "Sticker-by-sticker tracking of the 2026 World Cup album",
            "Duplicates control with quantity per sticker",
            "Progress by group, by team and overall total",
            "Unique code to trade with other collectors",
            "Automatic match of the stickers each one needs and can trade"
        ],
        type: "Web Application",
        role: "Full-Stack Development & UI/UX",
        pt: {
            description: "Um app web para controlar o álbum de figurinhas da Copa de 2026 e trocar repetidas com outros colecionadores por meio de um código único.",
            overview: "O Figurinhas do Hexa ajuda colecionadores a completar o álbum da Copa do Mundo de 2026. O usuário marca, seleção por seleção, quais figurinhas já tem e quais são repetidas, e sempre sabe quanto falta para completar o álbum.<br><br>Cada usuário recebe um código único. Para trocar, basta informar o código de outro colecionador: o sistema cruza as duas coleções e mostra exatamente quais figurinhas cada um precisa do outro, deixando a troca rápida e justa.",
            highlights: [
                "Controle figurinha por figurinha do álbum da Copa de 2026",
                "Controle de repetidas com quantidade por figurinha",
                "Progresso por grupo, por seleção e total geral",
                "Código único para trocar com outros colecionadores",
                "Cruzamento automático das figurinhas que cada um precisa e pode trocar"
            ],
            type: "Aplicação Web",
            role: "Desenvolvimento Full-Stack & UI/UX"
        },
        stack: [
            "Angular", "Node.js", "TypeScript", "MongoDB"
        ],
        integrations: [],
        url: "https://figurinhasdohexa.vercel.app",
        github: "",
        caminho: "assets/imgs/projects/Copa do Mundo/",
        total: 6
    },
    {
        title: "Mario Figurinhas",
        description: "Online store for single World Cup stickers, with PIX checkout and stock management.",
        overview: "Mario Figurinhas is an online store for collectors looking for the missing stickers of their World Cup albums. The customer chooses the album edition, picks exactly which stickers and how many they want, and checks out in a few steps.<br><br>Payment happens through a PIX QR code generated at checkout. Behind the scenes, an admin panel controls the stock of thousands of stickers per album, sticker types and prices, and all incoming orders.",
        highlights: [
            "Albums from multiple editions (2014, 2018, 2022, 2026)",
            "Sticker-by-sticker quantity selection",
            "Checkout with address lookup and PIX QR code",
            "Stock management with thousands of items per album",
            "Sticker types with custom price and color"
        ],
        type: "E-commerce",
        role: "Full-Stack Development & UI/UX",
        pt: {
            description: "Loja online de figurinhas avulsas da Copa do Mundo, com checkout via PIX e gestão de estoque.",
            overview: "A Mario Figurinhas é uma loja online para colecionadores que buscam as figurinhas que faltam em seus álbuns da Copa do Mundo. O cliente escolhe a edição do álbum, seleciona exatamente quais figurinhas e quantas quer, e finaliza a compra em poucos passos.<br><br>O pagamento é feito por um QR Code PIX gerado no checkout. Por trás, um painel administrativo controla o estoque de milhares de figurinhas por álbum, os tipos e preços de figurinhas e todos os pedidos recebidos.",
            highlights: [
                "Álbuns de várias edições (2014, 2018, 2022, 2026)",
                "Seleção de quantidade figurinha por figurinha",
                "Checkout com busca de endereço e QR Code PIX",
                "Gestão de estoque com milhares de itens por álbum",
                "Tipos de figurinha com preço e cor personalizados"
            ],
            type: "E-commerce",
            role: "Desenvolvimento Full-Stack & UI/UX"
        },
        stack: [
            "Angular", "Node.js", "TypeScript", "MongoDB"
        ],
        integrations: [
            "Gateway Mercado Pago"
        ],
        url: "https://mariofigurinhas.vercel.app",
        github: "",
        caminho: "assets/imgs/projects/Mario Figurinhas/",
        total: 6
    },
    {
        title: "Baterias Jaraguá",
        description: "Management system for a battery store: products, stock, orders, suppliers and deliveries.",
        overview: "A custom management system built for Baterias Jaraguá, a car battery store. It centralizes the day-to-day operation in a single panel: from the product catalog to the delivery made by the motoboys.<br><br>Products are registered with amperage, weight, brand, supplier, price and stock, and can be filtered in seconds. The system also tracks orders, scrap batteries, suppliers and user access.",
        highlights: [
            "Product catalog with filters by brand, supplier and amperage",
            "Real-time stock control",
            "Orders and scrap battery management",
            "Registration of brands, suppliers and motoboys",
            "Login and access control"
        ],
        type: "Management System",
        role: "Full-Stack Development & UI/UX",
        pt: {
            description: "Sistema de gestão para uma loja de baterias: produtos, estoque, pedidos, fornecedores e entregas.",
            overview: "Um sistema de gestão sob medida para a Baterias Jaraguá, loja de baterias automotivas. Ele centraliza a operação do dia a dia em um único painel: do catálogo de produtos até a entrega feita pelos motoboys.<br><br>Os produtos são cadastrados com amperagem, peso, marca, fornecedor, preço e estoque, e podem ser filtrados em segundos. O sistema também controla pedidos, sucatas, fornecedores e o acesso dos usuários.",
            highlights: [
                "Catálogo de produtos com filtros por marca, fornecedor e amperagem",
                "Controle de estoque em tempo real",
                "Gestão de pedidos e de sucatas",
                "Cadastro de marcas, fornecedores e motoboys",
                "Login e controle de acesso"
            ],
            type: "Sistema de Gestão",
            role: "Desenvolvimento Full-Stack & UI/UX"
        },
        stack: [
            "Angular", "Node.js", "TypeScript", "MongoDB"
        ],
        integrations: [],
        url: "",
        github: "",
        caminho: "assets/imgs/projects/Baterias Jaragua/",
        total: 1
    },
    {
        title: "Willian Aeronáutica",
        description: "Email marketing platform for Willian Aeronáutica that creates campaign artwork with AI and sends it to the registered contacts.",
        overview: "A custom platform built for Willian Aeronáutica, a company that works with aircraft parts and maintenance services. The team registers its products, services and email contacts, and this information becomes the raw material for every campaign.<br><br>Based on those records, the system uses artificial intelligence to generate on-brand promotional artwork, stores it in an image gallery and sends it in bulk to the registered emails, to all of them or to a specific category. In short: a mass email tool where the content is created by AI.",
        highlights: [
            "AI-generated campaign artwork based on products and services",
            "Registration of products, services and email contacts",
            "Contacts organized by categories",
            "Bulk sending to every contact or to a selected category",
            "Gallery with all the generated images"
        ],
        type: "Email Marketing Platform",
        role: "Full-Stack Development & UI/UX",
        pt: {
            description: "Plataforma de email marketing para a Willian Aeronáutica que cria artes de campanha com IA e envia para os contatos cadastrados.",
            overview: "Uma plataforma sob medida para a Willian Aeronáutica, empresa que trabalha com peças e serviços de manutenção aeronáutica. A equipe cadastra seus produtos, serviços e contatos de email, e essas informações viram a matéria-prima de cada campanha.<br><br>A partir desses cadastros, o sistema usa inteligência artificial para gerar artes promocionais alinhadas à marca, guarda tudo em uma galeria de imagens e envia em massa para os emails cadastrados, para todos ou para uma categoria específica. Resumindo: uma ferramenta de envio de email em massa com conteúdo criado por IA.",
            highlights: [
                "Artes de campanha geradas com IA a partir dos produtos e serviços",
                "Cadastro de produtos, serviços e contatos de email",
                "Contatos organizados por categorias",
                "Envio em massa para todos os contatos ou para uma categoria",
                "Galeria com todas as imagens geradas"
            ],
            type: "Plataforma de Email Marketing",
            role: "Desenvolvimento Full-Stack & UI/UX"
        },
        stack: [
            "Angular", "Node.js", "TypeScript", "MongoDB"
        ],
        integrations: [],
        url: "",
        github: "",
        caminho: "assets/imgs/projects/Willian Aeronautica/",
        total: 2
    },
    {
        title: "Task Manager",
        cover: 2,
        description: "A minimalist task manager with smart grouping and a weekly calendar view.",
        overview: "A task manager focused on simplicity and speed. Tasks are automatically grouped into Today, This week, Next week and Later, so the user always knows what comes first.<br><br>Besides the list, a weekly calendar shows every task in its day and time. The app has authentication, bulk actions and a dark interface with a strong accent color.",
        highlights: [
            "Automatic grouping by deadline",
            "Assigned, pending and completed tabs",
            "Bulk select to complete, edit or delete",
            "Weekly calendar view",
            "User authentication"
        ],
        type: "Web Application",
        role: "Full-Stack Development & UI/UX",
        pt: {
            title: "Gerenciador de Tarefas",
            cardTitle: "Gerenciador<br>de Tarefas",
            description: "Um gerenciador de tarefas minimalista com agrupamento inteligente e visão de calendário semanal.",
            overview: "Um gerenciador de tarefas focado em simplicidade e velocidade. As tarefas são agrupadas automaticamente em Hoje, Esta semana, Próxima semana e Depois, para que o usuário sempre saiba o que vem primeiro.<br><br>Além da lista, um calendário semanal mostra cada tarefa no seu dia e horário. O app tem autenticação, ações em massa e uma interface escura com uma cor de destaque marcante.",
            highlights: [
                "Agrupamento automático por prazo",
                "Abas de atribuídas, pendentes e concluídas",
                "Seleção em massa para concluir, editar ou excluir",
                "Visão de calendário semanal",
                "Autenticação de usuários"
            ],
            type: "Aplicação Web",
            role: "Desenvolvimento Full-Stack & UI/UX"
        },
        stack: [
            "Angular", "Node.js", "TypeScript", "MongoDB"
        ],
        integrations: [],
        url: "",
        github: "https://github.com/gabrieldumont-dev/task-manager",
        caminho: "assets/imgs/projects/Gerenciador de tarefas/",
        total: 4
    },
    {
        title: "Caminho da Luz",
        description: "Website for the official group pilgrimage of Caminho da Luz, through the mountains of Minas Gerais.",
        overview: "The official website of the Caminho da Luz 2026 group walk: a spiritual and physical journey of about 200 km through the mountains of Minas Gerais, ending at Pico da Bandeira.<br><br>The site guides the participant through everything they need: the official schedule, an interactive map with each day's stage and distance, how to register, what is included in the package and a gallery of the trail.",
        highlights: [
            "Interactive route map with daily stages",
            "Step-by-step registration information",
            "What is included: lodging, meals and support car",
            "Photo gallery of the trail",
            "Quick contact via WhatsApp"
        ],
        type: "Event Website",
        role: "UI/UX Design & Front-End",
        pt: {
            description: "Site da caminhada oficial em grupo do Caminho da Luz, pelas montanhas de Minas Gerais.",
            overview: "O site oficial da caminhada em grupo Caminho da Luz 2026: uma jornada espiritual e física de cerca de 200 km pelas montanhas de Minas Gerais, terminando no Pico da Bandeira.<br><br>O site guia o participante por tudo o que ele precisa: a programação oficial, um mapa interativo com a etapa e a distância de cada dia, como se inscrever, o que está incluso no pacote e uma galeria do percurso.",
            highlights: [
                "Mapa interativo do percurso com as etapas diárias",
                "Informações de inscrição passo a passo",
                "O que está incluso: hospedagem, refeições e carro de apoio",
                "Galeria de fotos do percurso",
                "Contato rápido pelo WhatsApp"
            ],
            type: "Site de Evento",
            role: "UI/UX Design & Front-End"
        },
        stack: [
            "HTML", "CSS", "JavaScript", "Bootstrap"
        ],
        integrations: [],
        url: "",
        github: "",
        caminho: "assets/imgs/projects/Caminho da Luz/",
        total: 5
    },
    {
        title: "iTour",
        description: "Marketplace that connects travelers to local tourism experiences, with a complete admin platform.",
        overview: "iTour is a tourism platform that connects travelers to authentic local experiences: trails, cultural tours, rappelling and much more. Users search by city, discover nearby experiences and book with checkout by PIX or credit card.<br><br>Behind the marketplace there is a full management platform for the iTour team, partners, agencies and city halls: sales dashboards, listing moderation, partner management, coupons, leads and tourism analytics.",
        highlights: [
            "Experience search by city and nearby suggestions",
            "Cart and checkout with PIX discount and installments",
            "Sales dashboard and conversion rate per listing",
            "Listing approval and partner management",
            "Coupons, leads, messages and tourism analytics"
        ],
        type: "Tourism Marketplace",
        role: "Full-Stack Development & UI/UX",
        pt: {
            description: "Marketplace que conecta viajantes a experiências de turismo local, com uma plataforma administrativa completa.",
            overview: "O iTour é uma plataforma de turismo que conecta viajantes a experiências locais autênticas: trilhas, passeios culturais, rapel e muito mais. Os usuários buscam por cidade, descobrem experiências próximas e reservam com checkout por PIX ou cartão de crédito.<br><br>Por trás do marketplace existe uma plataforma de gestão completa para a equipe iTour, parceiros, agências e prefeituras: dashboards de vendas, moderação de anúncios, gestão de parceiros, cupons, leads e análises de turismo.",
            highlights: [
                "Busca de experiências por cidade e sugestões próximas",
                "Carrinho e checkout com desconto no PIX e parcelamento",
                "Dashboard de vendas e taxa de conversão por anúncio",
                "Aprovação de anúncios e gestão de parceiros",
                "Cupons, leads, mensagens e análises de turismo"
            ],
            type: "Marketplace de Turismo",
            role: "Desenvolvimento Full-Stack & UI/UX"
        },
        stack: [
            "Angular", "Node.js", "MongoDB", "Bootstrap"
        ],
        integrations: [],
        url: "",
        github: "",
        caminho: "assets/imgs/projects/iTour/",
        total: 7
    },
]

/* ============================================================
 *  Helpers (used by index and project page)
 * ============================================================ */

// "Figurinhas do Hexa" -> "figurinhas-do-hexa"
function projectSlug(project) {
    return project.title
        .normalize("NFD").replace(/[̀-ͯ]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "")
}

function findProjectBySlug(slug) {
    return projectsJSON.findIndex(p => projectSlug(p) === slug)
}

// Returns the field in the current language (falls back to English)
function projectField(project, field) {
    const lang = typeof getLang === "function" ? getLang() : "en"
    if (lang === "pt" && project.pt && project.pt[field] !== undefined) {
        const value = project.pt[field]
        if (Array.isArray(value) ? value.some(v => v && v.trim()) : value) return value
    }
    return project[field]
}

function projectCardTitle(project) {
    const custom = projectField(project, "cardTitle")
    if (custom) return custom
    return projectField(project, "title").replace(" ", "<br>")
}

function projectImg(project, n) {
    return encodeURI(project.caminho + n + ".png")
}

function projectMobileImg(project, n) {
    return encodeURI(project.caminho + "c-" + n + ".png")
}

function projectUrl(project) {
    return "project.html?project=" + projectSlug(project)
}

function externalUrl(url) {
    if (!url) return ""
    return /^https?:\/\//i.test(url) ? url : "https://" + url
}
