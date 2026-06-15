const navSlide = () => {
    const burger = document.querySelector('#burger-menu');
    const nav = document.querySelector('#nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    burger.addEventListener('click', () => {
        // Toggle Nav drawer view
        nav.classList.toggle('nav-active');

        // Burger Animation Transformation
        burger.classList.toggle('toggle');

        // Accessibility state configuration
        const isExpanded = burger.getAttribute('aria-expanded') === 'true';
        burger.setAttribute('aria-expanded', !isExpanded);
    });

    // Automatically collapse drawer when a menu item option is selected
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if(nav.classList.contains('nav-active')) {
                nav.classList.remove('nav-active');
                burger.classList.remove('toggle');
                burger.setAttribute('aria-expanded', 'false');
            }
        });
    });
}

navSlide();