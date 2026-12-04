
import './styles/main.css';
import { searchBooks } from './api/books.js';
import { createBookCard } from './components/bookCard.js'
import {
    getFavorites,
    toggleFavorite,
    removeFavorite,
    isFavorite
} from './components/favorites.js';


const searchForm = document.querySelector('#search-form');
const searchInput = document.querySelector('#search-input');
const statusMessage = document.querySelector('#status-message');
const resultsCount = document.querySelector('#results-count');
const booksGrid = document.querySelector('#books-grid');
const favoritesList = document.querySelector('#favorites-list');
const favoritesCount = document.querySelector('#favorites-count');
const favoritesEmpty = document.querySelector('#favorites-empty');

let currentBooks = [];
let requestId = 0;

// Render book cards
function renderBooks(books) {
    booksGrid.replaceChildren();

    const fragment = document.createDocumentFragment();

    books.forEach(book => {
        const card = createBookCard(book, handleFavoriteToggle);
        fragment.appendChild(card);
    });

    booksGrid.appendChild(fragment);
}

// Search for books
searchForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const query = searchInput.value.trim();
    const currentRequest = ++requestId;

    booksGrid.replaceChildren();
    resultsCount.textContent = '';
    currentBooks = [];

    if (!query) {
        statusMessage.textContent = 'Please enter a search term.';
        statusMessage.classList.add('error');
        return;
    }

    statusMessage.classList.remove('error');
    statusMessage.textContent = 'Searching for books...';

    try {
        const books = await searchBooks(query);

        // Ignore outdated search responses
        if (currentRequest !== requestId) return;

        currentBooks = books;

        if (books.length === 0) {
            statusMessage.textContent = 'No books found.';
            return;
        }

        statusMessage.textContent = '';
        resultsCount.textContent = `${books.length} books found`;

        renderBooks(currentBooks);

    } catch (error) {
        if (currentRequest !== requestId) return;

        console.error(error);

        statusMessage.textContent =
            'Unable to load books. Please try again.';

        statusMessage.classList.add('error');
    }
});


function handleFavoriteToggle(book) {
    toggleFavorite(book);
    renderFavorites();
    updateFavoriteButtons();
}

function updateFavoriteButtons() {
    const cards = booksGrid.querySelectorAll('.book-card');

    cards.forEach(card => {
        const button = card.querySelector('.favorite-button');
        const saved = isFavorite(card.dataset.id);

        button.classList.toggle('active', saved);
        button.setAttribute('aria-pressed', String(saved));

        button.setAttribute(
            'aria-label',
            saved ? 'Remove from favorites' : 'Add to favorites'
        );
    });
}

function renderFavorites() {
    const favorites = getFavorites();

    favoritesList.replaceChildren();

    favoritesCount.textContent =
        `${favorites.length} ${favorites.length === 1 ? 'book' : 'books'} saved`;

    favoritesEmpty.hidden = favorites.length > 0;

    favorites.forEach(book => {
        const item = document.createElement('div');
        item.className = 'favorite-item';

        const cover = document.createElement('img');
        cover.className = 'favorite-cover';
        cover.src = book.cover || './assets/icons/book.svg';
        cover.alt = `${book.title} cover`;

        cover.addEventListener('error', () => {
            cover.src = './assets/icons/book.svg';
        }, { once: true });

        const info = document.createElement('div');
        info.className = 'favorite-info';

        const title = document.createElement('h3');
        title.textContent = book.title;

        const author = document.createElement('p');
        author.textContent =
            book.authors.join(', ') || 'Unknown author';

        const removeButton = document.createElement('button');
        removeButton.className = 'remove-favorite';
        removeButton.type = 'button';
        removeButton.textContent = '×';

        removeButton.setAttribute(
            'aria-label',
            `Remove ${book.title} from favorites`
        );

        removeButton.addEventListener('click', () => {
            removeFavorite(book.id);
            renderFavorites();
            updateFavoriteButtons();
        });

        info.append(title, author);
        item.append(cover, info, removeButton);

        favoritesList.appendChild(item);
    });
}

renderFavorites();
