/*
 * ============================================================
 *  PAGE TRANSITION
 * ============================================================
 *  - navigateTo(url, label, options): covers the screen and then
 *    changes the page.
 *  - pageReady(): called by the page scripts when everything is
 *    built; it uncovers the screen.
 *
 *  This file is loaded right after the #page-transition element
 *  (top of <body>), so the destination name is already on screen
 *  on the very first frame of the new page.
 * ============================================================
 */

const PT_LABEL_KEY  = "pt-label"
const PT_SCROLL_KEY = "pt-scroll"

const ptRoot  = document.querySelector("#page-transition")
const ptPanel = ptRoot.querySelector(".pt-panel")
const ptLabel = ptRoot.querySelector(".pt-label")
const ptSub   = ptRoot.querySelector(".pt-sub")

let ptNavigating = false
let ptRevealed   = false

if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual"
}

function ptSplit(text) {
    return [...(text || "")].map(char => `<span>${char}</span>`).join("")
}

function ptSetText(label, sub) {
    ptLabel.innerHTML = ptSplit(label)
    ptSub.innerHTML   = ptSplit(sub)
}

function ptReadStorage(key) {
    try { return sessionStorage.getItem(key) } catch (e) { return null }
}

function ptWriteStorage(key, value) {
    try { sessionStorage.setItem(key, value) } catch (e) {}
}

function ptRemoveStorage(key) {
    try { sessionStorage.removeItem(key) } catch (e) {}
}

// Label coming from the previous page
;(function () {
    const saved = ptReadStorage(PT_LABEL_KEY)
    if (saved) {
        try {
            const data = JSON.parse(saved)
            ptSetText(data.label, data.sub)
        } catch (e) {}
        ptRemoveStorage(PT_LABEL_KEY)
    }
})()

// Delay (in seconds) for the hero animations, so they start
// while the panel is leaving the screen.
const PAGE_INTRO_DELAY = 0.45

function revealPage() {
    if (ptRevealed) return
    ptRevealed = true

    // restore the scroll position (language change)
    const savedScroll = ptReadStorage(PT_SCROLL_KEY)
    if (savedScroll !== null) {
        ptRemoveStorage(PT_SCROLL_KEY)
        ptScrollTo(parseFloat(savedScroll) || 0)
    }

    const letters = ptRoot.querySelectorAll(".pt-text span")

    ptPanel.classList.remove("pt-edge-top")
    ptPanel.classList.add("pt-edge-bottom")

    const tl = gsap.timeline({
        onComplete: () => {
            ptRoot.classList.add("pt-hidden")
            ptSetText("", "")
        }
    })

    if (letters.length) {
        tl.to(letters, {
            top: -30,
            opacity: 0,
            duration: 0.25,
            ease: "power3.in",
            stagger: 0.01
        })
    }

    tl.fromTo(ptPanel,
        { yPercent: 0, y: 0 },
        // goes a bit further than the screen so the stripes (box-shadow) leave too
        { yPercent: -100, y: -40, duration: 0.9, ease: "power4.inOut" },
        letters.length ? "-=0.1" : 0
    )
}

function ptScrollTo(y) {
    window.scrollTo(0, y)
    if (typeof lenis !== "undefined" && lenis && lenis.scrollTo) {
        lenis.scrollTo(y, { immediate: true, force: true })
    }
    if (typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.update()
    }
}

// Called by the page scripts when everything is ready
function pageReady() {
    revealPage()
}

/**
 * Covers the screen and goes to another page.
 * @param {string} url
 * @param {string} label  big text shown during the transition
 * @param {object} options { sub: small text above the label, keepScroll: boolean }
 */
function navigateTo(url, label = "", options = {}) {
    if (ptNavigating) return
    ptNavigating = true

    ptWriteStorage(PT_LABEL_KEY, JSON.stringify({ label, sub: options.sub || "" }))
    if (options.keepScroll) {
        ptWriteStorage(PT_SCROLL_KEY, String(window.scrollY))
    } else {
        ptRemoveStorage(PT_SCROLL_KEY)
    }

    if (typeof lenis !== "undefined" && lenis && lenis.stop) lenis.stop()

    ptSetText(label, options.sub || "")
    ptRoot.classList.remove("pt-hidden")
    ptPanel.classList.remove("pt-edge-bottom")
    ptPanel.classList.add("pt-edge-top")

    const letters = ptRoot.querySelectorAll(".pt-text span")

    const go = () => { window.location.href = url }

    if (typeof gsap === "undefined") return go()

    gsap.set(letters, { top: 30, opacity: 0 })

    gsap.timeline({ onComplete: go })
        .fromTo(ptPanel,
            { yPercent: 100, y: 40 },
            { yPercent: 0, y: 0, duration: 0.8, ease: "power4.inOut" }
        )
        .to(letters, {
            top: 0,
            opacity: 1,
            duration: 0.3,
            ease: "power3.out",
            stagger: 0.02
        }, "-=0.15")
        .to({}, { duration: 0.15 })
}

// Back / forward buttons (page restored from the browser cache)
window.addEventListener("pageshow", event => {
    if (event.persisted) {
        ptNavigating = false
        ptRevealed   = false
        if (typeof lenis !== "undefined" && lenis && lenis.start) lenis.start()
        revealPage()
    }
})

// Safety net: never leave the screen covered
window.addEventListener("load", () => {
    setTimeout(() => {
        if (!ptRevealed && typeof gsap !== "undefined") revealPage()
    }, 4000)
})

// The scroll animations are calculated for the screen size the page
// opened with. If the layout switches between desktop and mobile
// (rotating a tablet, resizing the window), the page is rebuilt.
;(function () {
    const query = window.matchMedia("(max-width: 768px)")
    const onChange = () => {
        ptWriteStorage(PT_SCROLL_KEY, String(window.scrollY))
        window.location.reload()
    }
    if (query.addEventListener) query.addEventListener("change", onChange)
    else if (query.addListener) query.addListener(onChange)
})()
