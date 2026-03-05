let count = 0;
const countDisplay = document.getElementById('cart-count');

function addToCart() {
    count++;
    countDisplay.innerText = count;
    alert("Produto adicionado ao carrinho!");
}

// Lógica simples para troca de imagem na página 2
// O CSS já trata o hover, mas você pode usar JS para efeitos mais complexos.