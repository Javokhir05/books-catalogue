import { isFavorite } from "./favorites.js";
import favoriteIcon from '../assets/icons/heart.png';

export function createBookCard(book, onFavoriteToggle) {
  const card = document.createElement("div");
  card.className = "book-card";
  card.dataset.id = book.id;

  // Book cover
  if (book.cover) {
    const cover = document.createElement("img");

    cover.className = "book-cover";
    cover.src = book.cover;
    cover.alt = `Cover of ${book.title}`;
    cover.loading = "lazy";

    cover.addEventListener(
      "error",
      () => {
        cover.replaceWith(createPlaceholder());
      },
      { once: true },
    );

    card.appendChild(cover);
  } else {
    card.appendChild(createPlaceholder());
  }

  // Favorite button
  const favoriteButton = document.createElement("button");

  favoriteButton.className = "favorite-button";
  favoriteButton.type = "button";
  favoriteButton.setAttribute("aria-label", `Add ${book.title} to favorites`);

  const saved = isFavorite(book.id);

  favoriteButton.classList.toggle("active", saved);

  favoriteButton.setAttribute("aria-pressed", String(saved));

  favoriteButton.setAttribute(
    "aria-label",
    saved ? "Remove from favorites" : "Add to favorites",
  );

  favoriteButton.addEventListener("click", () => {
    onFavoriteToggle(book);
  });

  const heartIcon = document.createElement("img");

  heartIcon.src = favoriteIcon;
  heartIcon.alt = "";

  favoriteButton.appendChild(heartIcon);

  // Book information
  const info = document.createElement("div");
  info.className = "book-info";

  const title = document.createElement("h3");
  title.className = "book-title";
  title.textContent = book.title;

  const author = document.createElement("p");
  author.className = "book-author";
  author.textContent = book.authors.length
    ? book.authors.join(", ")
    : "Unknown author";

  const year = document.createElement("p");
  year.className = "book-year";
  year.textContent = book.year
    ? `Published: ${book.year}`
    : "Unknown publication year";

  info.append(title, author, year);
  card.append(favoriteButton, info);

  return card;
}

function createPlaceholder() {
  const placeholder = document.createElement("div");
  placeholder.className = "no-cover";

  const icon = document.createElement("img");
  icon.src = "./src/assets/icons/book.svg";
  icon.alt = "";

  const text = document.createElement("span");
  text.textContent = "No cover available";

  placeholder.append(icon, text);

  return placeholder;
}
