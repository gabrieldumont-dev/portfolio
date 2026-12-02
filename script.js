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

const body = document.body

// mobile / tablet layout (the same breakpoint used in responsive.css)
const isMobile = window.matchMedia("(max-width: 768px)").matches

/* ============================================================
 *  PROJECTS (rendered from projects.js)
 * ============================================================ */
function renderProjects() {
    const container = document.querySelector("#section-projects .projects")
    container.innerHTML = projectsJSON.map(project => `
            <div class="project" data-slug="${projectSlug(project)}">
                <span class="loading"></span>
                <h2>${projectCardTitle(project)}</h2>
                <p>${projectField(project, "description")}</p>
                <div class="img">
                    <img src="${projectImg(project, project.cover || 1)}" alt="${projectField(project, "title")}" width="1920" height="1080" style="height: auto">
                    <img class="img-2" src="" alt="">
                </div>
            </div>`).join("")
}
renderProjects()

/* ============================================================
 *  The project cards get their width from the images, so the
 *  animations (which measure the page) wait until every image
 *  knows its size. The page transition covers the screen meanwhile.
 * ============================================================ */
function waitForImageSizes(imgs, timeout = 5000){
    const start = performance.now()
    return new Promise(resolve => {
        (function check(){
            const ready = [...imgs].every(img => img.naturalWidth > 0 || (img.complete && img.getAttribute("src")))
            if (ready || performance.now() - start > timeout) return resolve()
            setTimeout(check, 30)
        })()
    })
}

waitForImageSizes(document.querySelectorAll("#section-about img, #section-projects .img img:not(.img-2)")).then(initIndex)

function initIndex(){

    const sectionHero   = document.querySelector("#section-hero")
    const titleHero     = sectionHero.querySelector("h1")
    titleHero.innerHTML = textToSpan(titleHero.innerHTML)

    gsap.from("#section-hero h1 span", {
        top: 30,
        opacity: 0,
        duration: 0.3,
        ease: "power3.out",
        stagger: 0.02,
        delay: PAGE_INTRO_DELAY,
    })

    const sectionAbout      = document.querySelector("#section-about")
    const titleAbout        = sectionAbout.querySelector(".title h1")
    titleAbout.innerHTML    = textToSpan(titleAbout.innerHTML)

    const column1About         = sectionAbout.querySelector(".column-1")
    const column2About         = sectionAbout.querySelector(".column-2")

    gsap.from("#section-about .title h1 span", {
        top: 30,
        opacity: 0,
        duration: 0.3,
        ease: "power3.out",
        stagger: 0.04,
        scrollTrigger: {
            trigger: sectionHero,
            start: `bottom+=${window.innerHeight * -0.5} top`,
            toggleActions: "play play play reverse",
        }
    })

    gsap.from(sectionAbout, {
        // transform: `translateY(${window.innerHeight * -1}px) scale(2)`,
        transform: `translateY(${window.innerHeight * -1}px)`,
        filter: "blur(10px)",
        // filter: "grayscale(1) blur(10px)",
        scrollTrigger: {
            trigger: sectionHero,
            start: `bottom bottom`,
            end: `bottom top`,
            scrub: 0,
            markers: false
        }
    })

    gsap.to(sectionAbout, {
        borderRadius: `0px 0px ${window.innerWidth / 2}px ${window.innerWidth / 2}px`,
        scrollTrigger: {
            trigger: sectionHero,
            start: `bottom+=${sectionAbout.clientHeight} bottom`,
            end: `bottom+=${sectionAbout.clientHeight} top`,
            scrub: 0,
            markers: false
        }
    })

    // on mobile the columns are stacked, so the parallax is smaller
    gsap.to(column2About, {
        transform: isMobile ? "translateY(0px)" : "translateY(-100px)",
        scrollTrigger: {
            trigger: sectionHero,
            start: `bottom bottom`,
            end: `bottom+=${sectionAbout.clientHeight} top`,
            scrub: 0,
            markers: false
        }
    })

    gsap.to(column1About, {
        transform: isMobile ? "translateY(0px)" : "translateY(250px)",
        scrollTrigger: {
            trigger: sectionHero,
            start: `bottom bottom`,
            end: `bottom+=${sectionAbout.clientHeight} top`,
            scrub: 0,
            markers: false
        }
    })

    const sectionProjects       = document.querySelector("#section-projects")
    const titleProjects         = document.querySelector("#section-projects > h1")
    const descriptionProjects   = document.querySelector("#section-projects > p")

    titleProjects.innerHTML         = textToSpan(titleProjects.innerHTML)
    descriptionProjects.innerHTML   = textToSpan(descriptionProjects.innerHTML)

    const contentProjects   =   sectionProjects.querySelector(".projects")
    const projects          = sectionProjects.querySelectorAll(".projects .project")

    gsap.from(sectionProjects, {
        // transform: `translateY(${window.innerHeight * -1}px) scale(2)`,
        transform: `translateY(${window.innerHeight * -1.5}px)`,
        filter: "blur(10px)",
        // filter: "grayscale(1) blur(10px)",
        scrollTrigger: {
            trigger: sectionHero,
            start: `bottom+=${sectionAbout.clientHeight} bottom`,
            end: `bottom+=${sectionAbout.clientHeight} top`,
            scrub: 0,
            markers: false
        }
    })

    const scrollTriggerProject = {
        trigger: sectionHero,
        start: `bottom+=${(window.innerHeight * -0.5) + sectionAbout.clientHeight} top`,
        toggleActions: "play play play reverse",
        markers: false
    }

    gsap.from("#section-projects > h1 span", {
        top: 30,
        opacity: 0,
        duration: 0.3,
        ease: "power3.out",
        stagger: 0.04,
        scrollTrigger: scrollTriggerProject
    })

    gsap.from("#section-projects > p span", {
        top: 10,
        opacity: 0,
        duration: 0.3,
        ease: "power3.out",
        stagger: 0.01,
        scrollTrigger: scrollTriggerProject
    })

    for (let i = 0; i < projects.length; i++) {
        gsap.from(projects[i], {
            filter: "blur(100px)",
            transform: `translateY(${projects[i].clientHeight * 0.3}px)`,
            // top: projects[i].clientHeight * 0.5,
            scrollTrigger: {
                trigger: sectionHero,
                start: `bottom+=${sectionAbout.clientHeight + projects[i].offsetTop} bottom`,
                end: `bottom+=${sectionAbout.clientHeight + projects[i].offsetTop + (projects[i].clientHeight * 0.7)} bottom`,
                scrub: 0,
                markers: false
            }
        })

        projects[i].addEventListener("mouseenter", function () {
            cursor.classList.add("cursor-project")
        })

        projects[i].addEventListener("mouseleave", function () {
            cursor.classList.remove("cursor-project")
        })

        projects[i].addEventListener("click", function (event) {
            const url = projectUrl(projectsJSON[i])
            if (event.ctrlKey || event.metaKey) {
                window.open(url, "_blank")
                return
            }
            navigateTo(url, projectField(projectsJSON[i], "title"), {
                sub: `${t("project.label")} ${String(i + 1).padStart(2, "0")} / ${String(projectsJSON.length).padStart(2, "0")}`
            })
        })

        const titleProject          = projects[i].querySelector("h2")
        const descriptionProject    = projects[i].querySelector("p")

        const translate = isMobile ? 0.15 : 0.6

        gsap.to(titleProject, {
            transform: `translateY(${projects[i].clientHeight * translate}px)`,
            scrollTrigger: {
                trigger: sectionHero,
                start: `bottom+=${sectionAbout.clientHeight + projects[i].offsetTop} bottom`,
                end: `bottom+=${sectionAbout.clientHeight + projects[i].offsetTop + (projects[i].clientHeight)} top`,
                scrub: 0,
                markers: false
            }
        })

        gsap.to(descriptionProject, {
            transform: `translateY(-${projects[i].clientHeight * translate}px)`,
            scrollTrigger: {
                trigger: sectionHero,
                start: `bottom+=${sectionAbout.clientHeight + projects[i].offsetTop} bottom`,
                end: `bottom+=${sectionAbout.clientHeight + projects[i].offsetTop + (projects[i].clientHeight)} top`,
                scrub: 0,
                markers: false
            }
        })

        const loading = projects[i].querySelector(".loading")

        const animationLoading = gsap.to(loading, {
            height: "100%",
            duration: 5,
            ease: "none",
            repeat: -1,
            paused: true,

            onRepeat: () => {
                changeImg()
            }
        });

        // Controla pelo scroll
        ScrollTrigger.create({
            trigger: sectionHero,
            start: `bottom+=${sectionAbout.clientHeight + projects[i].offsetTop + (projects[i].clientHeight * 0.7)} bottom`,
            markers: false,

            onEnter: () => animationLoading.play(),

            onLeaveBack: () => {  
                positionImg = (imgs.cover || 1) - 1
                changeImg()
                animationLoading.pause(0)
            },
        });

        let positionImg = projectsJSON[i].cover || 1
        const tagsImgs  = projects[i].querySelectorAll(".img img")
        const imgs      = projectsJSON[i]

        function changeImg(){
            if (positionImg + 1 <= imgs.total){
                positionImg += 1
            } else {
                positionImg = 1
            }

            const srcImg = projectImg(imgs, positionImg)
            if (tagsImgs[1].classList.contains("img-2-active")){
                tagsImgs[1].classList.remove("img-2-active")
                tagsImgs[1].classList.remove("animation-in")

                tagsImgs[0].src = srcImg
                tagsImgs[0].classList.add("animation-in")
            } else {
                tagsImgs[1].src = srcImg
                tagsImgs[1].classList.add("img-2-active")
                tagsImgs[1].classList.add("animation-in")

                tagsImgs[0].classList.remove("animation-in")
            }
        }
    }

    // gsap.to(sectionProjects, {
    //     borderRadius: "0px 0px 1000px 1000px",
    //     scrollTrigger: {
    //         trigger: sectionHero,
    //         start: `bottom+=${sectionAbout.clientHeight + sectionProjects.clientHeight} bottom`,
    //         end: `bottom+=${sectionAbout.clientHeight + sectionProjects.clientHeight} top`,
    //         scrub: 0,
    //         markers: false
    //     }
    // })

    const sectionContact        = document.querySelector("#section-contact")
    const titleContact          = document.querySelector("#section-contact > h1")
    const descriptionContact    = document.querySelector("#section-contact > p")

    titleContact.innerHTML         = textToSpan(titleContact.innerHTML)
    descriptionContact.innerHTML   = textToSpan(descriptionContact.innerHTML)

    const contentContacts    = sectionContact.querySelectorAll(".contacts div")

    gsap.from(sectionContact, {
        transform: `translateY(${window.innerHeight * -1}px)`,
        filter: "blur(10px)",
        scrollTrigger: {
            trigger: sectionHero,
            start: `bottom+=${sectionAbout.clientHeight + sectionProjects.clientHeight} bottom`,
            end: `bottom+=${sectionAbout.clientHeight + sectionProjects.clientHeight} top`,
            scrub: 0,
            markers: false
        }
    })

    const scrollTriggerContact = {
        trigger: sectionHero,
        start: `bottom+=${(window.innerHeight * -0.5) + sectionAbout.clientHeight + sectionProjects.clientHeight} top`,
        toggleActions: "play play play reverse",
        markers: false
    }

    gsap.from("#section-contact > h1 span", {
        top: 30,
        opacity: 0,
        duration: 0.3,
        ease: "power3.out",
        stagger: 0.03,
        scrollTrigger: scrollTriggerContact
    })

    gsap.from("#section-contact > p span", {
        top: 10,
        opacity: 0,
        duration: 0.3,
        ease: "power3.out",
        stagger: 0.03,
        scrollTrigger: scrollTriggerContact
    })

    gsap.set(contentContacts[0], {
        y: "-100%",
    })

    gsap.to(contentContacts[0], {
        y: isMobile ? "0%" : "-15%",
        scrollTrigger: {
            trigger: sectionHero,
            start: `bottom+=${sectionAbout.clientHeight + sectionProjects.clientHeight} bottom`,
            end: `bottom+=${sectionAbout.clientHeight + sectionProjects.clientHeight + window.innerHeight} bottom`,
            scrub: 0,
            markers: false
        }
    })

    gsap.set(contentContacts[1], {
        y: "200%",
    })

    gsap.to(contentContacts[1], {
        y: isMobile ? "0%" : "-50%",
        scrollTrigger: {
            trigger: sectionHero,
            start: `bottom+=${sectionAbout.clientHeight + sectionProjects.clientHeight} bottom`,
            end: `bottom+=${sectionAbout.clientHeight + sectionProjects.clientHeight + window.innerHeight} bottom`,
            scrub: 0,
            markers: false
        }
    })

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

    function scrollar(section){
        window.scrollTo({
            top: sectionY(section),
            left: 0,
            behavior: 'smooth'
        });
    }

    function sectionY(section){
        let y = 0

        if (section > 0){
            y += sectionHero.clientHeight
        }

        if (section > 1){
            y += sectionAbout.clientHeight
        }

        if (section > 2){
            y += sectionProjects.clientHeight
        }
        return y
    }

    /* ============================================================
     *  ARRIVING FROM ANOTHER PAGE
     *  index.html#about / #projects / #contact  -> section
     *  index.html#project-<slug>                -> that project card
     * ============================================================ */
    function scrollToHash(){
        const hash = decodeURIComponent(window.location.hash.replace("#", ""))
        if (!hash) return
        const sections = { home: 0, about: 1, projects: 2, contact: 3, contacts: 3 }
        let y = null
        setTimeout(() => {
            window.scrollTo({
                top: sectionY(sections[hash]),
                left: 0,
                behavior: 'instant'
            });
        }, 100);

        history.replaceState(null, "", window.location.pathname + window.location.search)
        return

        if (hash in sections){
            y = sectionY(sections[hash])
        } else if (hash.startsWith("project-")){
            const card = contentProjects.querySelector(`.project[data-slug="${hash.replace("project-", "")}"]`)
            if (card){
                y = card.offsetTop - (window.innerHeight - card.clientHeight) / 2
            }
        }

        history.replaceState(null, "", window.location.pathname + window.location.search)

        if (y !== null){
            ptScrollTo(Math.max(0, y))
        }
    }

    scrollToHash()
    pageReady()

    window.scrollar = scrollar
}
