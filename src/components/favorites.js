
let favorites = [];

export function getFavorites() {
    return [...favorites];
}

export function isFavorite(bookId) {
    return favorites.some(book => book.id === bookId);
}

export function addFavorite(book) {
    if (!isFavorite(book.id)) {
        favorites.push(book);
    }
}

export function removeFavorite(bookId) {
    favorites = favorites.filter(book => book.id !== bookId);
}

export function toggleFavorite(book) {
    if (isFavorite(book.id)) {
        removeFavorite(book.id);
    } else {
        addFavorite(book);
    }
}
