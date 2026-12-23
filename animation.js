// SCROLL ANIMATION: bottom to top, once
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const items = document.querySelectorAll(
        ".hero-image, .hero-content, .stats-container, .section-heading, " +
            ".service-card, .project-card, .process-card, " +
            ".about-content, .technology-card, .contact-card"
    );

    const observer = new IntersectionObserver(
        (entries) => {
            entries
            .filter((e) => e.isIntersecting)
            .forEach((entry, i) => {
                const el = entry.target;
                el.style.animationDelay = i * 100 + "ms";
                el.classList.add("show");
                el.addEventListener("animationend", (event) => {
                    if (event.target !== el) return;
                    el.classList.remove("reveal", "show");
                    el.style.animationDelay = "";
                });
                observer.unobserve(el);
            });
        },
        {threshold: 0.1}
    );

    items.forEach((el) => {
        el.classList.add("reveal");
        observer.observe(el);
    });
}
