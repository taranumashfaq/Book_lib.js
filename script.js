// 1. Array of objects containing 12 book records
const books = [
  { id: "B01", title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Fiction", year: 1925, rating: 4.4, available: true },
  { id: "B02", title: "To Kill a Mockingbird", author: "Harper Lee", genre: "Fiction", year: 1960, rating: 4.8, available: true },
  { id: "B03", title: "Dune", author: "Frank Herbert", genre: "Sci-Fi", year: 1965, rating: 4.7, available: false },
  { id: "B04", title: "1984", author: "George Orwell", genre: "Sci-Fi", year: 1949, rating: 4.6, available: true },
  { id: "B05", title: "Sapiens", author: "Yuval Noah Harari", genre: "Non-Fiction", year: 2011, rating: 4.5, available: true },
  { id: "B06", title: "Atomic Habits", author: "James Clear", genre: "Self-Help", year: 2018, rating: 4.8, available: true },
  { id: "B07", title: "The Alchemist", author: "Paulo Coelho", genre: "Fiction", year: 1988, rating: 4.2, available: false },
  { id: "B08", title: "Project Hail Mary", author: "Andy Weir", genre: "Sci-Fi", year: 2021, rating: 4.7, available: true },
  { id: "B09", title: "Educated", author: "Tara Westover", genre: "Non-Fiction", year: 2018, rating: 4.5, available: false },
  { id: "B10", title: "Deep Work", author: "Cal Newport", genre: "Self-Help", year: 2016, rating: 4.4, available: true },
  { id: "B11", title: "The Martian", author: "Andy Weir", genre: "Sci-Fi", year: 2011, rating: 4.6, available: true },
  { id: "B12", title: "Thinking, Fast and Slow", author: "Daniel Kahneman", genre: "Non-Fiction", year: 2011, rating: 4.3, available: true }
];

// DOM references
const bookGrid = document.getElementById("bookGrid");
const findResult = document.getElementById("findResult");
const searchInput = document.getElementById("searchInput");
const findBtn = document.getElementById("findBtn");
const filterButtons = document.querySelectorAll(".filter-btn");
const methodName = document.getElementById("methodName");
const methodDesc = document.getElementById("methodDesc");
const codeSnippet = document.getElementById("codeSnippet");

// Helper: Update educational status bar
function updateStatus(method, description, code) {
  methodName.textContent = method;
  methodDesc.textContent = description;
  codeSnippet.textContent = code;
}

// Helper: Build HTML for a single book card
function createBookCardHTML(book) {
  const statusClass = book.available ? "badge-available" : "badge-borrowed";
  const statusText = book.available ? "Available" : "Borrowed";
  return `
    <article class="book-card">
      <div>
        <div class="book-id">${book.id}</div>
        <h3 class="book-title">${book.title}</h3>
        <p class="book-author">by ${book.author}</p>
      </div>
      <div>
        <div class="book-meta">
          <span>Published: ${book.year}</span>
          <span>Rating: ${book.rating} / 5</span>
        </div>
        <div>
          <span class="badge badge-genre">${book.genre}</span>
          <span class="badge ${statusClass}">${statusText}</span>
        </div>
      </div>
    </article>
  `;
}

// 2. forEach() — Display records on the webpage
function displayBooks(bookList) {
  bookGrid.innerHTML = "";
  if (bookList.length === 0) {
    bookGrid.innerHTML = "<p>No books match this condition.</p>";
    return;
  }

  bookList.forEach(function (book) {
    bookGrid.innerHTML += createBookCardHTML(book);
  });
}

// 3. filter() — Filter records based on selected condition
function applyFilter(filterType) {
  findResult.classList.add("hidden");

  if (filterType === "all") {
    displayBooks(books);
    updateStatus(
      "forEach()",
      `Displaying all ${books.length} books in the library.`,
      "books.forEach(book => renderCard(book));"
    );
    return;
  }

  let filteredBooks = [];
  let snippet = "";

  if (filterType === "available") {
    filteredBooks = books.filter(book => book.available === true);
    snippet = "const filtered = books.filter(book => book.available === true);";
  } else if (filterType === "top-rated") {
    filteredBooks = books.filter(book => book.rating >= 4.5);
    snippet = "const filtered = books.filter(book => book.rating >= 4.5);";
  } else {
    filteredBooks = books.filter(book => book.genre === filterType);
    snippet = `const filtered = books.filter(book => book.genre === "${filterType}");`;
  }

  displayBooks(filteredBooks);
  updateStatus(
    "filter()",
    `Found ${filteredBooks.length} book(s) matching "${filterType}".`,
    snippet
  );
}

// 4. find() — Search for a single specific record by ID or Title
function searchBook() {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) {
    findResult.classList.remove("hidden");
    findResult.classList.add("error");
    findResult.innerHTML = "<strong>Please enter a Book ID (e.g., B03) or part of a title to search.</strong>";
    return;
  }

  const foundBook = books.find(
    book =>
      book.id.toLowerCase() === query ||
      book.title.toLowerCase().includes(query)
  );

  findResult.classList.remove("hidden");

  if (foundBook) {
    findResult.classList.remove("error");
    findResult.innerHTML = `
      <p style="margin-bottom: 10px;"><strong>Result found using <code>find()</code>:</strong></p>
      ${createBookCardHTML(foundBook)}
    `;
    updateStatus(
      "find()",
      `Matched "${foundBook.title}" (${foundBook.id}).`,
      `const book = books.find(b => b.id.toLowerCase() === "${query}" || b.title.toLowerCase().includes("${query}"));`
    );
  } else {
    findResult.classList.add("error");
    findResult.innerHTML = `<strong>No book found matching "${searchInput.value.trim()}".</strong>`;
    updateStatus(
      "find()",
      `No matching record returned (result: undefined).`,
      `const book = books.find(b => b.id.toLowerCase() === "${query}" || b.title.toLowerCase().includes("${query}"));`
    );
  }
}

// Event listeners
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    applyFilter(btn.dataset.filter);
  });
});

findBtn.addEventListener("click", searchBook);
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchBook();
});

// Initial render on page load using forEach()
displayBooks(books);