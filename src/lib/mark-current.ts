/** Marks the link in a contents list whose section is being read, and keeps that link in view when the list scrolls. */
export function markCurrentOnScroll(nav: HTMLElement) {
    const items = [...nav.querySelectorAll<HTMLAnchorElement>('a')].flatMap((link) => {
        const section =
            link.pathname === location.pathname && document.getElementById(decodeURIComponent(link.hash.slice(1)));
        return section ? [{ link, section }] : [];
    });
    let current: HTMLAnchorElement | undefined;

    function update() {
        const isAtEnd =
            window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        const passed = items.findLast(({ section }) => section.getBoundingClientRect().top <= 140);
        const link = (isAtEnd ? items.at(-1) : (passed ?? items[0]))?.link;
        if (!link || link === current) return;

        current?.removeAttribute('aria-current');
        link.setAttribute('aria-current', 'location');
        current = link;

        const linkBox = link.getBoundingClientRect();
        const navBox = nav.getBoundingClientRect();
        nav.scrollLeft += linkBox.left - navBox.left - (navBox.width - linkBox.width) / 2;
        nav.scrollTop += linkBox.top - navBox.top - (navBox.height - linkBox.height) / 2;
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
}
