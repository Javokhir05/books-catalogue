
import './styles/main.css';
import { searchBooks } from './api/books.js';
import { createBookCard } from './components/bookCard.js';

const searchForm = document.querySelector('#search-form');
const searchInput = document.querySelector('#search-input');
const statusMessage = document.querySelector('#status-message');
const resultsCount = document.querySelector('#results-count');
const booksGrid = document.querySelector('#books-grid');

let currentBooks = [];
let requestId = 0;

// Render book cards
function renderBooks(books) {
    booksGrid.replaceChildren();

    const fragment = document.createDocumentFragment();

    books.forEach(book => {
        const card = createBookCard(book);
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
