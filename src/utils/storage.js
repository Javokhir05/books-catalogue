const STORAGE_KEY = 'library-favorites';

// Getting the favorites user saved from localStorage

export function loadFavorites() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);

        if(!data){
            return [];
        }
        const favorites = JSON.parse(data);   // parsing data into JSON

        return Array.isArray(favorites) ? favorites : [];

    }
    catch (error){
        console.error('failed to load favorites from localStorage:', error);
        return [];
    }
}

// saving the favorites to localStorage

export function saveFavorites(favorites){
    try{
        localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    }
    catch (error){
        console.error('Failed to save favorites:', error);
    }
}