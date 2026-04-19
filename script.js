
// array, lista de objetos, cada objeto é um filme/série
const catalogo = [
    {
        id: 1,
        titulo: "Titanic",
        tipo: "filme",
        ano: 1997,
        generos: ["romance", "drama"],
        nota: 9.5,
        assistido: true
    },
    {
        id: 2,
        titulo: "Stranger Things",
        tipo: "serie",
        ano: 2016,
        generos: ["ficção", "terror"],
        nota: 9.0,
        assistido: false
    },
    {
        id: 3,
        titulo: "Avatar",
        tipo: "filme",
        ano: 2009,
        generos: ["ficção"],
        nota: 8.0,
        assistido: true
    },
    {
        id: 4,
        titulo: "Round 6",
        tipo: "serie",
        ano: 2021,
        generos: ["drama"],
        nota: 8.5,
        assistido: false
    },
    {
        id: 5,
        titulo: "Vingadores",
        tipo: "filme",
        ano: 2019,
        generos: ["ação", "aventura"],
        nota: 8.7,
        assistido: true
    },
    {
        id: 6,
        titulo: "Breaking Bad",
        tipo: "serie",
        ano: 2008,
        generos: ["crime", "drama"],
        nota: 9.8,
        assistido: false
    }
];

console.log(catalogo); // vai mostrar todo o catalogo no console

// vai acessar o primeiro item do array (posição 0) e mostra o titulo
console.log("Primeiro título:", catalogo[0].titulo); 
// mostra o ano do ultimo item 
console.log("Ano do ultimo item:", catalogo[catalogo.length - 1].ano);

// vai verificaar se o terceiro item possui um segundo genero
if (catalogo[2].generos.length > 1) {
    console.log("Segundo gênero do terceiro item:", catalogo[2].generos[1]);

} else {
    console.log("O terceiro item não possui um segundo gênero.");
}

// vai mostar o tipo, título e ano de cada item em lista 
catalogo.forEach(function (item) {
    console.log(`- [${item.tipo}] ${item.titulo} (${item.ano})`);
});

// vai criar um novo array com os titulos em maiusculo 
let titulosEmCaixaAlta = catalogo.map(function (item) {
    return item.titulo.toUpperCase();
});
console.log("Títulos em maiusculo:", titulosEmCaixaAlta);

// vai selecionar os itens não assistidos
let listaNaoAssistidos = catalogo.filter(function (item) {
    return item.assistido === false;
});
console.log("Quantidade de não assistidos:", listaNaoAssistidos.length);

// encontra o primeiro item com nota alta
let destaque = catalogo.find(item => item.nota >= 9);
if (destaque) {
    console.log("Destaque:", destaque.titulo, "-", destaque.nota );
} else {
    console.log( "Nenhum item com nota maior ou igual a 9 encontrado. ");
    }

// vai somar as notas dos itens e vai calcular a media das notas
// soma as notas 
let somaNotas = catalogo.reduce((total, item) => total + item.nota, 0);
//media geral
let mediaGeral = somaNotas / catalogo.length;
console.log("Média geral:", mediaGeral.toFixed(2));
//meedia dos assistidos
let listaAssistidos = catalogo.filter(item => item.assistido);
if (listaAssistidos.length > 0) {
    let somaAssistidos = listaAssistidos.reduce((total, item) => total + item.nota, 0);
    let mediaAssistidos = somaAssistidos / listaAssistidos.length;


    console.log("Média dos assistidos:" , mediaAssistidos.toFixed(2));
} else {
    console.log("Nenhum item assistido. ");
}

 // vai verificar se existe algum  item antes de 2000
 let existeAntigo = catalogo.some(item => item.ano < 2000);
 console.log("Existe item com ano menor que 2000:", existeAntigo);
 // vai verificar se todos possuem pelo menos 1 genero
let todosComGenero = catalogo.every(item => item.generos.length > 0);
console.log("Todos os itens têm pelo menos um gênero:", todosComGenero);

function resumo() {

// Total de itens
    let total = catalogo.length;
    // quantidade de filmes cadastrados
     let totalFilmes = catalogo.filter(item => item.tipo === "filme").length;
    //quantidade de series cadastradas 
    let totalSeries = catalogo.filter(item => item.tipo === "serie").length;
    // quantidade de nao assistidos 
    let qtdNaoAssistidos = catalogo.filter(item => item.assistido === false).length;

    // ranking top 3 
    //ordena pela nota maior para a  menor
    // cria uma copia
    let copia = [...catalogo]; 
    // ordena a copia
    copia.sort((a, b) => b.nota - a.nota); 
    // vai pegar os 3 primeiros
    let top3 = copia.slice(0, 3); 
     
    
    // transforma em lista no html
    let listaTop3 = top3
    .map((item, i) => `<li>${i + 1}º - ${item.titulo} (${item.nota})</li>`)
    .join("");
// pega a div do html 
let output = document.getElementById("output");
//coloca tudo dentro da div
output.innerHTML = `
<h2> RESUMO: </h2> 
<p>Total de itens no catálogo: ${total}</p>
    <p>Quantidade de filmes: ${totalFilmes} </p>
    <p>Quantidade de séries: ${totalSeries}</p>
    <p>Quantidade de não assistidos: ${qtdNaoAssistidos}</p>
    <p>Média geral de notas: ${mediaGeral.toFixed(2)}</p>

    <h3>Top 3:</h3>
    <ul>
        ${listaTop3}
    </ul>
    `;
}
// chamando a funçao
resumo(); 














