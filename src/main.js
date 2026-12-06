
import './styles/main.css';
import { searchBooks } from './api/books.js';
import { createBookCard } from './components/bookCard.js'
import {
    getFavorites,
    toggleFavorite,
    removeFavorite,
    isFavorite
} from './components/favorites.js';
import {
    showStatus,
    clearStatus
} from './components/status.js';
import { initTheme } from './theme.js';
import { debounce } from './utils/debounce.js';

const searchForm = document.querySelector('#search-form');
const searchInput = document.querySelector('#search-input');
const resultsCount = document.querySelector('#results-count');
const booksGrid = document.querySelector('#books-grid');
const favoritesList = document.querySelector('#favorites-list');
const favoritesCount = document.querySelector('#favorites-count');
const favoritesEmpty = document.querySelector('#favorites-empty');
const authorFilter = document.querySelector('#author-filter');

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


async function performSearch() {
    const query = searchInput.value.trim();
    const currentRequest = ++requestId;

    booksGrid.replaceChildren();
    resultsCount.textContent = '';
    currentBooks = [];

    populateAuthorFilter([]);

    if (!query) {
        showStatus(
            'empty',
            'Enter a search term',
            'Search by book title, author or keyword.'
        );
        return;
    }

    showStatus(
        'loading',
        'Searching for books...',
        'Please wait a moment.'
    );

    try {
        const books = await searchBooks(query);

        if (currentRequest !== requestId) return;

        currentBooks = books;

        populateAuthorFilter(currentBooks);

        if (books.length === 0) {
            showStatus(
                'empty',
                'No books found',
                'Try a different title, author or keyword.'
            );
            return;
        }

        clearStatus();

        resultsCount.textContent =
            `${books.length} books found`;

        renderBooks(currentBooks);

    } catch (error) {
        if (currentRequest !== requestId) return;

        console.error(error);

        showStatus(
            'error',
            'Unable to load books',
            'Please check your connection or try again later.'
        );
    }
}



const debouncedSearch = debounce(performSearch, 500);

searchInput.addEventListener('input', () => {
    // Invalidate previous search responses
    requestId++;

    if (!searchInput.value.trim()) {
        debouncedSearch.cancel();
        performSearch();
        return;
    }

    debouncedSearch();
});

searchForm.addEventListener('submit', (event) => {
    event.preventDefault();

    debouncedSearch.cancel();
    performSearch();
});



function populateAuthorFilter(books) {
    authorFilter.replaceChildren();

    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = 'All authors';

    authorFilter.appendChild(defaultOption);

    const authors = [
        ...new Set(books.flatMap(book => book.authors))
    ].sort((a, b) => a.localeCompare(b));

    authors.forEach(author => {
        const option = document.createElement('option');

        option.value = author;
        option.textContent = author;

        authorFilter.appendChild(option);
    });

    authorFilter.disabled = authors.length === 0;
}


authorFilter.addEventListener('change', () => {
    const selectedAuthor = authorFilter.value;

    const filteredBooks = selectedAuthor
        ? currentBooks.filter(book =>
            book.authors.includes(selectedAuthor)
        )
        : currentBooks;

    resultsCount.textContent =
        `${filteredBooks.length} books found`;

    renderBooks(filteredBooks);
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
populateAuthorFilter([]);
initTheme();
