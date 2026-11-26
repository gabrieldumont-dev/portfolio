const lenis = new Lenis({
    smoothWheel: true,
    smoothTouch: false,
    lerp: 0.1,        // quanto menor, mais suave
    wheelMultiplier: 1
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

const nav = document.querySelector("nav")

// mobile layout (the same breakpoint used in responsive.css)
const isMobile = window.matchMedia("(max-width: 768px)").matches

/* ============================================================
 *  PROJECT FROM THE URL  (project.html?project=<slug>)
 * ============================================================ */
const params        = new URLSearchParams(window.location.search)
const projectParam  = params.get("project") || ""

let projectIndex = findProjectBySlug(projectParam)
if (projectIndex < 0 && /^\d+$/.test(projectParam) && projectsJSON[+projectParam]) {
    projectIndex = +projectParam   // also accepts ?project=0, ?project=1 ...
}

const project = projectsJSON[projectIndex]

if (!project) {
    window.location.replace("index.html#projects")
} else {
    buildPage()
}

/* ============================================================
 *  NAV
 * ============================================================ */
const sectionsIndex = ["", "about", "projects", "contact"]
const sectionsKeys  = ["nav.home", "nav.about", "nav.projects", "nav.contacts"]

function scrollar(section){
    const hash = sectionsIndex[section] ? "#" + sectionsIndex[section] : ""
    navigateTo("index.html" + hash, t(sectionsKeys[section]))
}

document.querySelector("#nav-back").addEventListener("click", function (event) {
    if (event.ctrlKey || event.metaKey) return
    event.preventDefault()
    const hash = project ? "#project-" + projectSlug(project) : "#projects"
    navigateTo("index.html" + hash, t("nav.projects"))
})

/* ============================================================
 *  BUILD
 * ============================================================ */
async function buildPage(){
    renderProject()
    // on small screens the phone is hidden, so its images are not even downloaded
    const mobileImgs = isMobile ? [] : await detectMobileImgs()
    await setupMobile(mobileImgs)
    initAnimations()
    pageReady()
}

function pad(n){
    return String(n).padStart(2, "0")
}

function escapeHTML(text){
    const div = document.createElement("div")
    div.textContent = text
    return div.innerHTML
}

function renderProject(){
    const title = projectField(project, "title")
    const type  = projectField(project, "type")

    document.title = `${title} | Gabriel Dumont`

    // hero
    document.querySelector("#project-counter").textContent      = `${t("project.label")} ${pad(projectIndex + 1)} / ${pad(projectsJSON.length)}`
    document.querySelector("#project-type-hero").textContent    = type
    document.querySelector("#project-title").textContent        = title
    document.querySelector("#project-description").textContent  = projectField(project, "description")

    // info
    document.querySelector("#project-type").textContent = type
    document.querySelector("#project-role").textContent = projectField(project, "role")

    const tags = list => list
        .filter(item => item && item.trim())
        .map(item => `<span>${escapeHTML(item)}</span>`)
        .join("")

    document.querySelector("#project-stack").innerHTML = tags(project.stack || [])

    const integrations = (project.integrations || []).filter(item => item && item.trim())
    if (integrations.length){
        document.querySelector("#project-integrations").innerHTML = tags(integrations)
    } else {
        document.querySelector("#project-integrations-block").remove()
    }

    // overview + buttons
    document.querySelector("#project-overview").innerHTML = projectField(project, "overview")

    const visit  = document.querySelector("#project-visit")
    const github = document.querySelector("#project-github")

    if (project.url){
        visit.href = externalUrl(project.url)
    } else {
        visit.remove()
    }

    if (project.github){
        github.href = externalUrl(project.github)
    } else {
        github.remove()
    }

    if (!project.url && !project.github){
        document.querySelector(".content-btns").remove()
    }

    // highlights
    const highlights = (projectField(project, "highlights") || []).filter(item => item && item.trim())
    const listHighlights = document.querySelector("#project-highlights")
    if (highlights.length){
        listHighlights.innerHTML = highlights.map((item, i) => `
                        <div>
                            <span>${pad(i + 1)}</span><p>${item}</p>
                        </div>`).join("")
    } else {
        listHighlights.parentElement.remove()
    }

    // desktop images
    let imgs = ""
    for (let n = 1; n <= project.total; n++){
        imgs += `
                <div data-img="${n}">
                    <img src="${projectImg(project, n)}" alt="${escapeHTML(title)} - ${n}" width="1920" height="1080" style="height: auto">
                </div>`
    }
    document.querySelector("#project-imgs").innerHTML = imgs

    // next project
    const next = projectsJSON[(projectIndex + 1) % projectsJSON.length]
    document.querySelector("#next-title").textContent       = projectField(next, "title")
    document.querySelector("#next-description").textContent = projectField(next, "description")
    const nextImg = document.querySelector("#next-img")
    nextImg.src = projectImg(next, next.cover || 1)
    nextImg.alt = projectField(next, "title")
}

/* ============================================================
 *  MOBILE IMAGES (c-1.png, c-2.png ...)
 *  Checks which ones exist. If none exist, the phone is removed.
 * ============================================================ */
function imageExists(src, timeout = 3500){
    return new Promise(resolve => {
        const img = new Image()
        const timer = setTimeout(() => resolve(false), timeout)
        img.onload  = () => { clearTimeout(timer); resolve(true) }
        img.onerror = () => { clearTimeout(timer); resolve(false) }
        img.src = src
    })
}

async function detectMobileImgs(){
    const checks = []
    for (let n = 1; n <= project.total; n++){
        checks.push(imageExists(projectMobileImg(project, n)).then(exists => exists ? n : null))
    }
    return (await Promise.all(checks)).filter(n => n !== null)
}

async function setupMobile(mobileImgs){
    const celular   = document.querySelector("#section-project .celular")
    const mobileImg = document.querySelector("#project-mobile-img")

    if (!mobileImgs.length){
        celular.remove()
        return
    }

    let current = mobileImgs[0]
    mobileImg.src = projectMobileImg(project, current)
    mobileImg.alt = projectField(project, "title") + " - mobile"

    // the phone width changes the size of the desktop images,
    // so it must be ready before the animations measure the page
    try { await mobileImg.decode() } catch (e) {}

    /*
     * Two stacked images: the new screen is revealed on top of the old
     * one (which stays still underneath), so the phone is never empty
     * during the change.
     * The images swap roles on every change, so no image is reloaded.
     */
    const frame = mobileImg.parentElement
    frame.style.position = "relative"

    // z-index only works on positioned elements: without this, the image
    // in the flow would always stay below the other one
    mobileImg.style.position = "relative"

    const layerImg = mobileImg.cloneNode()
    layerImg.removeAttribute("id")
    layerImg.setAttribute("aria-hidden", "true")
    layerImg.style.position      = "absolute"
    layerImg.style.opacity       = "0"
    layerImg.style.pointerEvents = "none"
    frame.appendChild(layerImg)

    const layers = [mobileImg, layerImg]   // [0] = visible one

    // the top image covers exactly the same area as the one in the flow
    function alignLayer(img){
        if (img === mobileImg) return
        img.style.top    = mobileImg.offsetTop + "px"
        img.style.left   = mobileImg.offsetLeft + "px"
        img.style.width  = mobileImg.offsetWidth + "px"
        img.style.height = mobileImg.offsetHeight + "px"
    }

    /*
     * Only one change runs at a time and it is never interrupted, so it
     * is always smooth. If the user scrolls fast, the images in between
     * are skipped: when a change ends, the next one goes straight to the
     * image that is on screen at that moment.
     */
    let target    = current   // image that should be on the phone
    let animating = false

    function showMobile(n){
        if (!mobileImgs.includes(n)) return
        target = n
        if (!animating) runChange()
    }

    async function runChange(){
        if (target === current) return
        animating = true

        const n = target
        const [visible, incoming] = layers
        alignLayer(incoming)

        incoming.src = projectMobileImg(project, n)
        try { await incoming.decode() } catch (e) {}

        gsap.set(visible,  { zIndex: 1 })
        gsap.set(incoming, { zIndex: 2 })

        /*
         * Mask reveal from bottom to top:
         * clip-path inset(100% 0 0 0) = mask with 0 height (nothing visible)
         * clip-path inset(0%   0 0 0) = mask with 100% height (all visible)
         */
        gsap.set(incoming, { opacity: 1, clipPath: "inset(100% 0% 0% 0%)" })

        await new Promise(resolve => {
            gsap.to(incoming, {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 0.8,
                ease: "power3.inOut",
                onComplete: resolve
            })
        })

        gsap.set(visible, { opacity: 0 })
        layers.reverse()
        current   = n
        animating = false

        runChange()   // the user may already be on another image
    }

    // When a desktop image crosses the middle of the screen,
    // the phone shows its mobile version.
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting){
                showMobile(parseInt(entry.target.dataset.img))
            }
        })
    }, {
        rootMargin: "-50% 0px -50% 0px",
        threshold: 0
    })

    document.querySelectorAll("#project-imgs > div").forEach(div => observer.observe(div))
}

/* ============================================================
 *  ANIMATIONS
 * ============================================================ */
function initAnimations(){
    const sectionHero = document.querySelector("#section-hero")

    const titleHero     = sectionHero.querySelector("h1")
    titleHero.innerHTML = textToSpan(titleHero.innerHTML)

    const descriptionHero     = sectionHero.querySelector("p")
    descriptionHero.innerHTML = textToSpan(descriptionHero.innerHTML)

    const h2Hero = sectionHero.querySelectorAll("h2")
    // 14 é o numero de caractes q <spam>x</span> tem
    const numCaracteres = titleHero.innerHTML.length / 14
    // alert(numCaracteres)
    // alert(0.1 / (10 / 5))
    gsap.from("#section-hero h1 span", {
        top: 30,
        opacity: 0,
        duration: 0.3,
        ease: "power3.out",
        stagger: 0.1 / (numCaracteres / 5),
        delay: PAGE_INTRO_DELAY,
    })

    gsap.from("#section-hero p span", {
        top: 30,
        opacity: 0,
        duration: 0.3,
        ease: "power3.out",
        stagger: 0.005,
        delay: PAGE_INTRO_DELAY,
    })

    gsap.from(h2Hero, {
        opacity: 0,
        y: 20,
        duration: 0.5,
        delay: PAGE_INTRO_DELAY,
    })

    const sectionProject    = document.querySelector("#section-project")
    const infoProject       = sectionProject.querySelector(".info")
    gsap.set(infoProject, {
        top: nav.clientHeight + 20 + "px"
    })
    const descriptsProject      = sectionProject.querySelectorAll(".descript > div")

    const imgsProject           = sectionProject.querySelector(".imgs")
    const contentImgsProject    = sectionProject.querySelector(".content-img")
    const celularProject        = sectionProject.querySelector(".celular")
    if (celularProject){
        gsap.set(celularProject, {
            top: nav.clientHeight + 20 + "px",
            height: window.innerHeight - nav.clientHeight - 40
        })
    }

    gsap.from(sectionProject, {
        transform: `translateY(${window.innerHeight * -1}px)`,
        filter: "blur(10px)",
        scrollTrigger: {
            trigger: sectionHero,
            start: `bottom bottom`,
            end: `bottom top`,
            scrub: 0,
            markers: false
        }
    })

    const animationDivs = {
        opacity: 0,
        y: 50,
        filter: "blur(10px)",
        duration: 0.5,
        ease: true,
        scrollTrigger: {
            trigger: sectionHero,
            start: `bottom+=${window.innerHeight * -0.5} top`,
            toggleActions: "play play play reverse",
        }
    }

    gsap.from(infoProject, animationDivs)

    if (descriptsProject[0]) gsap.from(descriptsProject[0], animationDivs)
    if (descriptsProject[1]) gsap.from(descriptsProject[1], {
        opacity: 0,
        y: 50,
        filter: "blur(10px)",
        duration: 0.5,
        ease: true,
        scrollTrigger: {
            trigger: sectionHero,
            start: `bottom top`,
            toggleActions: "play play play reverse",
            markers: false
        }
    })

    const animationImgs = {
        opacity: 0,
        y: 50,
        filter: "blur(10px)",
        duration: 0.5,
        ease: true,
        scrollTrigger: {
            trigger: sectionHero,
            start: `bottom+=${(imgsProject.getBoundingClientRect().top - sectionProject.getBoundingClientRect().top) + (window.innerHeight * 0.3)} bottom`,
            toggleActions: "play play play reverse",
            markers: false
        }
    }

    if (celularProject) gsap.from(celularProject, animationImgs)
    gsap.from(contentImgsProject, animationImgs)

    const sectionNext   = document.querySelector("#section-next")
    const titleNext     = sectionNext.querySelector("h1")
    titleNext.innerHTML = textToSpan(titleNext.innerHTML)

    const contentNext = sectionNext.querySelector(".content")

    gsap.from(sectionNext, {
        transform: `translateY(${window.innerHeight * -0.7}px)`,
        filter: "blur(10px)",
        scrollTrigger: {
            trigger: sectionHero,
            start: `bottom+=${sectionProject.clientHeight} bottom`,
            end: `bottom+=${sectionProject.clientHeight} top`,
            scrub: 0,
            markers: false
        }
    })

    gsap.from("#section-next > h1 span", {
        top: 30,
        opacity: 0,
        duration: 0.3,
        ease: "power3.out",
        stagger: 0.04,
            scrollTrigger: {
            trigger: sectionHero,
            start: `bottom+=${(window.innerHeight * -0.7) + sectionProject.clientHeight} top`,
            toggleActions: "play play play reverse",
            markers: false
        }
    })

    contentNext.addEventListener("mouseenter", function () {
        cursor.classList.add("cursor-project")
    })

    contentNext.addEventListener("mouseleave", function () {
        cursor.classList.remove("cursor-project")
    })

    // next project
    const nextIndex = (projectIndex + 1) % projectsJSON.length
    const next      = projectsJSON[nextIndex]
    contentNext.addEventListener("click", function (event) {
        const url = projectUrl(next)
        if (event.ctrlKey || event.metaKey) {
            window.open(url, "_blank")
            return
        }
        navigateTo(url, projectField(next, "title"), {
            sub: `${t("project.label")} ${pad(nextIndex + 1)} / ${pad(projectsJSON.length)}`
        })
    })
}

function textToSpan(text){
    let newText = ""
    let ignore  = false
    for (let i = 0; i < text.length; i++){
        if (text[i] == "<"){
            ignore = true
        }
        if (!ignore){
            // keeps HTML entities (&amp; &lt; ...) as a single letter
            if (text[i] == "&"){
                const end = text.indexOf(";", i)
                if (end > -1 && end - i <= 8){
                    newText += `<span>${text.slice(i, end + 1)}</span>`
                    i = end
                    continue
                }
            }
            newText += `<span>${text[i]}</span>`
        } else {
            newText += text[i]
        }
        if (text[i] == ">"){
            ignore = false
        }
    }
    return newText
}
