//Criação de uma timeline do gsup com animações sincronizadas com o scroll
var tl = gsap.timeline({
    scrollTrigger: {
        trigger: '.two',
        start: '0% 95%',
        end: '70% 50%',
        scrub: true,
        markers: true, //depuração
    },
});

tl.to(
    '#fanta',
    {
        top: '120%', //move o elemento com id 'fanta' para 120% do topo
        left: '0%', //move o elemento com id 'fanta' para 0% da esquerda
    },
    'orange'
); //Nomeando esse trecho de animação como 'orange' para sicronização

tl.to(
    '#laranja-cortada',
    {
        top: '160%', //move o elemento com id 'laranja-cortada' para 160% do topo
        left: '23%', //move o elemento com id 'laranja-cortada' para 23% da esquerda
    },
    'orange'
); //Sincronizado com a animação nomeada 'orange'

tl.to(
    '#laranja',
    {
        width: '15%', //diminui a largura do elemento com id 'laranja' para 15%
        top: '160%', //move o elemento com id 'laranja' para 160% do topo
        right: '10%', //move o elemento com id 'laranja' para 10% da direita
    },
    'orange'
);

tl.to(
    '#folha',
    {
        top: '110%', //move o elemento com id 'folha' para 110% do topo
        left: '70%', //move o elemento com id 'folha' para 70% da esquerda
        rotate: '430deg', //rotaciona o elemento com id 'folha' em 130 graus
    },
    'orange'
);

tl.to(
    '#folha2',
    {
        top: '110%', //move o elemento com id 'folha2' para 110% do topo
        left: '0%', //move o elemento com id 'folha2' para 0% da esquerda
        rotate: '430deg', //rotaciona o elemento com id 'folha2' em 130 graus
    },
    'orange'
);

//Criando outra timeline

var tl2 = gsap.timeline({
    scrollTrigger: {
        trigger: '.three',
        start: '0% 95%',
        end: '20% 50%', //Fim da animação(topo da tela atinge 50% da altura quando estiver 20% da seção .three)
        scrub: true,
        markers: true, //depuração
    },
});

//Definindo a animação dos elementos com a timeline tl2
tl2.from(
    '.lemon1',
    {
        rotate: '-90deg', //Inicia o elemento com a classe 'lemon' rotacionado em -90 graus
        top: '110%', //Inicia o movimento fora da tela, à esquerda (-100%)
        left: '-100%', //Inicia o elemento ligeiramente abaixo da tela (110% do topo)
    },
    'ca'
) //Nomeando esse trecho de animação como 'ca' para sicronização

tl2.from(
    '#cocacola',
    {
        rotate: '-90deg', //Inicia o elemento com a classe 'lemon' rotacionado em -90 graus
        top: '110%', //Inicia o movimento fora da tela, à esquerda (-100%)
        left: '-100%', //Inicia o elemento ligeiramente abaixo da tela (110% do topo)
    },
    'ca'
) //Nomeando esse trecho de animação como 'ca' para sicronização

tl2.from(
    '.lemon2',
    {
        rotate: '90deg', //Inicia o elemento com a classe 'lemon' rotacionado em -90 graus
        top: '110%', //Inicia o movimento fora da tela, à esquerda (-100%)
        left: '100%', //Inicia o elemento ligeiramente abaixo da tela (110% do topo)
    },
    'ca'
) //Nomeando esse trecho de animação como 'ca' para sicronização

tl2.from(
    '#pepsi',
    {
        rotate: '90deg', //Inicia o elemento com a classe 'lemon' rotacionado em -90 graus
        top: '110%', //Inicia o movimento fora da tela, à esquerda (-100%)
        left: '100%', //Inicia o elemento ligeiramente abaixo da tela (110% do topo)
    },
    'ca'
) //Nomeando esse trecho de animação como 'ca' para sicronização

tl2.to("#laranja-cortada",{
    width:"19%",
    left: "40.5%",
    top: "204%"
}, 'ca')
tl2.to("#fanta",{
    width:"30%",
    top: "210%",
    left: "35%",
}, 'ca')