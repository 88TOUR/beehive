export const smoothScroll = (id: string, noParallax = false) => {
    const element = document.getElementById(id);
    if (!element) return;

    if (noParallax) {
        window.dispatchEvent(new CustomEvent('PARALLAX_DISABLE'));
    }

    element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
    });

    if (noParallax) {
        // Basic debounce/timeout to re-enable parallax after scroll
        // A more robust way would be scrollend event but it's not supported in all browsers yet
        let isScrolling: any;
        const onScroll = () => {
            window.clearTimeout(isScrolling);
            isScrolling = setTimeout(() => {
                window.removeEventListener('scroll', onScroll);
                window.dispatchEvent(new CustomEvent('PARALLAX_ENABLE'));
            }, 100);
        };
        window.addEventListener('scroll', onScroll);
    }
};
