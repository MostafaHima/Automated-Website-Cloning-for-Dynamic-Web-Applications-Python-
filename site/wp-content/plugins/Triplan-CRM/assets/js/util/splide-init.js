document.addEventListener('DOMContentLoaded', function () {
    const splide = new Splide('.splide', {
        type: 'loop',
        drag: 'free',
        arrows: false,
        pagination: false,
        autoWidth: true,
        gap: '1rem',
        focus: 'left',
        speed: 0.1,
        autoScroll: {
            speed: 0.5,
            pauseOnHover: true,
            pauseOnFocus: true,
        },
    });
    splide.mount(window.splide.Extensions);

    
}); 