
import {
    loadFavorites,
    saveFavorites
} from '../utils/storage.js';

// Restore favorites when the application starts
let favorites = loadFavorites();

export function getFavorites() {
    return [...favorites];
}

export function isFavorite(bookId) {
    return favorites.some(book => book.id === bookId);
}

export function addFavorite(book) {
    if (!isFavorite(book.id)) {
        favorites.push(book);
        saveFavorites(favorites);
    }
}

export function removeFavorite(bookId) {
    favorites = favorites.filter(
        book => book.id !== bookId
    );

    saveFavorites(favorites);
}

export function toggleFavorite(book) {
    if (isFavorite(book.id)) {
        removeFavorite(book.id);
    } else {
        addFavorite(book);
    }
}
