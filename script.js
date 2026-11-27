const books = [
  { id: 1, title: 'O Pequeno Príncipe', author: 'Antoine de Saint-Exupéry', genre: 'Fábula', price: 39.90, stock: 12, cover: 'https://covers.openlibrary.org/b/isbn/9780156013987-L.jpg' },
  { id: 2, title: 'Dom Casmurro', author: 'Machado de Assis', genre: 'Romance', price: 34.50, stock: 8, cover: 'https://covers.openlibrary.org/b/id/647501-L.jpg' },
  { id: 3, title: 'Orgulho e Preconceito', author: 'Jane Austen', genre: 'Romance', price: 42.90, stock: 5, cover: 'https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg' },
  { id: 4, title: 'A Revolução dos Bichos', author: 'George Orwell', genre: 'Ficção', price: 29.90, stock: 0, cover: 'https://covers.openlibrary.org/b/isbn/9780451526342-L.jpg' },
  { id: 5, title: 'O Hobbit', author: 'J. R. R. Tolkien', genre: 'Fantasia', price: 49.90, stock: 3, cover: 'https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg' },
  { id: 6, title: 'Memórias Póstumas', author: 'Machado de Assis', genre: 'Clássico', price: 36.00, stock: 7, cover: 'https://covers.openlibrary.org/b/id/123152-L.jpg' },
  { id: 7, title: 'Dom Quixote', author: 'Miguel de Cervantes', genre: 'Aventura', price: 54.90, stock: 0, cover: 'https://covers.openlibrary.org/b/id/4918434-L.jpg' },
  { id: 8, title: 'Frankenstein', author: 'Mary Shelley', genre: 'Terror', price: 37.90, stock: 4, cover: 'https://covers.openlibrary.org/b/id/12356249-L.jpg' }
];

const grid = document.querySelector('#gradeLivros');
const searchForm = document.querySelector('#formularioPesquisa');
const searchInput = document.querySelector('#entradaPesquisa');
const sortSelect = document.querySelector('#selecaoOrdenacao');
const emptyState = document.querySelector('#estadoVazio');
const resultCount = document.querySelector('#contadorResultados');

const modal = document.querySelector('#modalFinalizacao');
const modalClose = document.querySelector('#fecharModal');
const checkoutContent = document.querySelector('#conteudoFinalizacao');
const successView = document.querySelector('#visualizacaoSucesso');
const checkoutForm = document.querySelector('#formularioFinalizacao');
const quantityInput = document.querySelector('#entradaQuantidade');
const stockMessage = document.querySelector('#mensagemEstoque');
const confirmPurchase = document.querySelector('#confirmarCompra');
const cartCount = document.querySelector('#contadorCarrinho');

let selectedBook = null;
let cartItems = 0;

function formatPrice(price) {
  return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function renderBooks(list) {
  grid.innerHTML = list.map((book) => {
    const available = book.stock > 0;

    return `
      <article class="cartao-livro">
        <div class="capa-livro">
          <img class="imagem-capa" src="${book.cover}" alt="Capa do livro ${book.title}">
        </div>
        <div class="informacoes-livro">
          <div class="metadados-livro">
            <span class="genero">${book.genre}</span>
            <span class="estoque ${available ? '' : 'esgotado'}">
              ${available ? `${book.stock} em estoque` : 'Esgotado'}
            </span>
          </div>
          <h3>${book.title}</h3>
          <span class="autor">${book.author}</span>
          <div class="linha-compra">
            <strong class="preco">${formatPrice(book.price)}</strong>
            <button class="botao-comprar" type="button" data-comprar="${book.id}" ${available ? '' : 'disabled'}>
              ${available ? 'Comprar' : 'Indisponível'}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');

  emptyState.hidden = list.length !== 0;
  resultCount.textContent = `${list.length} ${list.length === 1 ? 'livro' : 'livros'}`;

  document.querySelectorAll('[data-comprar]').forEach((button) => {
    button.addEventListener('click', () => openCheckout(Number(button.dataset.comprar)));
  });
}

function getVisibleBooks() {
  const term = searchInput.value.trim().toLowerCase();
  let filtered = term
    ? books.filter((book) => `${book.title} ${book.author} ${book.genre}`.toLowerCase().includes(term))
    : [...books];

  switch (sortSelect.value) {
    case 'priceAsc': filtered.sort((a, b) => a.price - b.price); break;
    case 'priceDesc': filtered.sort((a, b) => b.price - a.price); break;
    case 'title': filtered.sort((a, b) => a.title.localeCompare(b.title, 'pt-BR')); break;
  }

  return filtered;
}

function updateCatalog() {
  renderBooks(getVisibleBooks());
}

function openCheckout(bookId) {
  selectedBook = books.find((book) => book.id === bookId);
  if (!selectedBook || selectedBook.stock < 1) return;

  checkoutContent.hidden = false;
  successView.hidden = true;
  checkoutForm.reset();
  quantityInput.value = 1;
  quantityInput.max = selectedBook.stock;
  stockMessage.textContent = `Disponível: ${selectedBook.stock} unidade${selectedBook.stock === 1 ? '' : 's'}`;
  stockMessage.style.color = '#55745c';

  document.querySelector('#tituloLivroFinalizacao').textContent = selectedBook.title;
  document.querySelector('#autorLivroFinalizacao').textContent = selectedBook.author;
  document.querySelector('#precoLivroFinalizacao').textContent = formatPrice(selectedBook.price);
  document.querySelector('#capaFinalizacao').style.backgroundImage = `url("${selectedBook.cover}")`;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeCheckout() {
  modal.hidden = true;
  document.body.style.overflow = '';
}

quantityInput.addEventListener('input', () => {
  if (!selectedBook) return;
  const quantity = Number(quantityInput.value);

  if (quantity > selectedBook.stock) {
    stockMessage.textContent = `Estoque insuficiente. Máximo: ${selectedBook.stock}.`;
    stockMessage.style.color = '#a44d4d';
    confirmPurchase.disabled = true;
  } else if (quantity < 1) {
    stockMessage.textContent = 'Informe pelo menos 1 unidade.';
    stockMessage.style.color = '#a44d4d';
    confirmPurchase.disabled = true;
  } else {
    stockMessage.textContent = `Disponível: ${selectedBook.stock} unidade${selectedBook.stock === 1 ? '' : 's'}`;
    stockMessage.style.color = '#55745c';
    confirmPurchase.disabled = false;
  }
});

checkoutForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const quantity = Number(quantityInput.value);
  if (!selectedBook || quantity < 1 || quantity > selectedBook.stock) return;

  selectedBook.stock -= quantity;
  cartItems += quantity;
  cartCount.textContent = cartItems;

  checkoutContent.hidden = true;
  successView.hidden = false;
  updateCatalog();
});

searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  updateCatalog();
});

searchInput.addEventListener('input', updateCatalog);
sortSelect.addEventListener('change', updateCatalog);
modalClose.addEventListener('click', closeCheckout);
document.querySelector('#continuarComprando').addEventListener('click', closeCheckout);

modal.addEventListener('click', (event) => {
  if (event.target === modal) closeCheckout();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !modal.hidden) closeCheckout();
});

renderBooks(books);
