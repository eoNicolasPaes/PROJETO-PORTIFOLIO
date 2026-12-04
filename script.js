
/* EFEITO DE DIGITAÇÃO */

var typed = new Typed('#typed', {
    strings: [
        'Desenvolvedor FrontEnd',
        'Desenvolvedor BackEnd',
        'Desenvolvedor UI/UX'
    ],

    typeSpeed: 70,
    backSpeed: 50,
    backDelay: 1000,
    loop: true
});


/* ANIMAÇÕES DA PÁGINA */

ScrollReveal().reveal('.texto-home', {
    origin: 'left',
    distance: '50px',
    duration: 1000,
    delay: 200
});

ScrollReveal().reveal('.imagem-home', {
    origin: 'right',
    distance: '50px',
    duration: 1000,
    delay: 300
});

ScrollReveal().reveal('.imagem-sobre', {
    origin: 'left',
    distance: '50px',
    duration: 1000,
    delay: 200
});

ScrollReveal().reveal('.texto-sobre', {
    origin: 'right',
    distance: '50px',
    duration: 1000,
    delay: 300
});

ScrollReveal().reveal('.servico', {
    origin: 'bottom',
    distance: '40px',
    duration: 1000,
    delay: 200,
    interval: 200
});

ScrollReveal().reveal('.projetos-container img', {
    origin: 'bottom',
    distance: '40px',
    duration: 1000,
    interval: 150
});
