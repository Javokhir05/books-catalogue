
# Simple Books Catalogue

A responsive web application for searching books using
the Open Library API. Users can explore books, filter
results by author, save their favorite books and switch
between light and dark themes.

## Live demo

[Open Books Catalogue](https://javokhir05.github.io/books-catalogue/)

## Task

[Original assignment](https://drive.google.com/file/d/1swszcMU9rF_-zRJaA2VchPuU_d7yrAbs/view)

## Features

- Search books by title, author or keyword.
- Display book covers, titles, authors and publication years.
- Add and remove books from favorites.
- Save favorite books using localStorage.
- Filter search results by author.
- Switch between light and dark themes.
- Save the selected theme using localStorage.
- Debounced live search.
- Loading, error and empty search states.
- Responsive design for desktop and mobile devices.

## Technologies

- HTML5
- CSS3
- JavaScript (ES6+)
- Vite
- Open Library API
- Web Storage API (localStorage)

## How to run the app

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Javokhir05/books-catalogue
   ```

2. Navigate to the project directory:

   ```bash
   cd books-catalogue
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in the terminal.

## Production build

Generate an optimized production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

The production files are generated in the `dist` folder.


## Project structure

```text
books-catalogue/
├── src/
│   ├── api/
│   │   └── books.js
│   ├── assets/
│   │   └── icons/
│   │       ├── book.svg
│   │       ├── search.png
│   │       ├── heart.png
│   │       ├── moon.svg
│   │       ├── sun.svg
│   │       └── favicon.svg
│   ├── components/
│   │   ├── bookCard.js
│   │   ├── favorites.js
│   │   └── status.js
│   ├── styles/
│   │   └── main.css
│   ├── utils/
│   │   ├── debounce.js
│   │   └── storage.js
│   ├── main.js
│   └── theme.js
├── index.html
├── package-lock.json
├── package.json
├── .gitignore
├── vite.config.js
└── README.md
```

## API

This application uses the public Open Library API.

- Documentation: https://openlibrary.org/developers/api
- Search API: https://openlibrary.org/search.json
- Covers API: https://covers.openlibrary.org

No API key is required for this application.
