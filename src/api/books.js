

const API_URL = 'https://openlibrary.org/search.json';
const COVER_URL = 'https://covers.openlibrary.org/b/id';

export async function searchBooks(query) {
    const searchQuery = query.trim();

    if (!searchQuery) {
        throw new Error('Please enter a search term.');
    }

    const params = new URLSearchParams({
        q: searchQuery,
        limit: '20',
        fields: 'key,title,author_name,first_publish_year,cover_i'
    });

    const response = await fetch(`${API_URL}?${params}`);

    if (!response.ok) {
        throw new Error(
            `Unable to retrieve books. HTTP ${response.status}`
        );
    }

    const data = await response.json();

    return data.docs.map(book => ({
        id: book.key,
        title: book.title || 'Unknown title',
        authors: book.author_name || [],
        year: book.first_publish_year || null,
        cover: book.cover_i
            ? `${COVER_URL}/${book.cover_i}-M.jpg?default=false`
            : null
    }));
}
