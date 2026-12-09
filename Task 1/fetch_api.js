// TODO: Store the API's base URL in a constant
const BASE_URL = "https://raw.githubusercontent.com/matthew-dean-brown/lifechoices_api/main/index.json";

// TODO: Use fetch() with .then() to get all books and log them to the console
fetch(BASE_URL)
  .then((response) => {
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response.json();
  })
  .then((data) => {
    console.log("Books (.then):", data.books);
  })
  .catch((error) => {
    console.error("Could not load books:", error.message);
  });

// TODO: Rewrite the same request as an async function using async/await
// TODO: Check response.ok and throw an error if the request fails (test it with /books/999)
// TODO: Wrap your requests in try...catch and log a friendly error message
async function getAllBooks() {
  try {
    const response = await fetch(BASE_URL);
    if (!response.ok) {
      throw new Error(`Failed to fetch books (Status: ${response.status})`);
    }
    const data = await response.json();
    console.log("Books (async/await):", data.books);
  } catch (error) {
    console.error("Something went wrong while fetching books:", error.message);
  }
}

// TODO: Fetch a single book by its id and log its title and year using a template literal
async function getBookById(id) {
  try {
    const response = await fetch(BASE_URL);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }
    const data = await response.json();
    const book = data.books.find((item) => item.id === id);

    if (!book) {
      throw new Error(`Book with ID ${id} was not found.`);
    }

    console.log(`${book.title} (${book.year})`);
  } catch (error) {
    console.error("We couldn't find that book:", error.message);
  }
}

// TODO: Fetch the authors and the members at the same time using Promise.all()
async function getAuthorsAndMembers() {
  try {
    const [authorsRes, membersRes] = await Promise.all([
      fetch(BASE_URL),
      fetch(BASE_URL),
    ]);

    if (!authorsRes.ok || !membersRes.ok) {
      throw new Error("One or more requests failed.");
    }

    const [authorsData, membersData] = await Promise.all([
      authorsRes.json(),
      membersRes.json(),
    ]);

    console.log("Authors:", authorsData.authors);
    console.log("Members:", membersData.members);
  } catch (error) {
    console.error("Error loading authors and members:", error.message);
  }
}


getAllBooks();
getBookById(4);
getBookById(999); 
getAuthorsAndMembers();