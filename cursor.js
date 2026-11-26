var cursor = document.querySelector("#cursor")
gsap.set(cursor, {
    xPercent: -50,
    yPercent: -50
})

window.addEventListener("mousemove", (e) => {
    gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.6,
        // duration: 0,
        ease: "power3.out"
    })
})