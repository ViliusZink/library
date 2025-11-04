const myLibrary = [];
let dialog;

document.addEventListener("DOMContentLoaded", function () {
    dialog = document.getElementById("dialog");
    const button = document.getElementById("addBook");
    const saveButton = document.getElementById("save");
    const titleInput = document.getElementById("title");
    const authorInput = document.getElementById("author");
    const pagesInput = document.getElementById("pages");
    const readInput = document.getElementById("read");
    button.addEventListener("click", () => addBook());
    saveButton.addEventListener("click", () => closeDialog(titleInput.value, authorInput.value, pagesInput.value, readInput.checked));

    saveButton.disabled = true;

    [titleInput, authorInput, pagesInput].forEach(input => {
        input.addEventListener("input", () => {
            if (titleInput.value.trim() && authorInput.value.trim() && pagesInput.value.trim()) {
                saveButton.disabled = false;
            } else {
                saveButton.disabled = true;
            }
        });
    });
});

function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
}

function addBookToLibrary(title, author, pages, read) {
    const newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
}

function displayBooks() {
    const library = document.getElementById("library");
    library.innerHTML = "";

    for (let i = 0; i < myLibrary.length; ++i){
        const bookCard = document.createElement("div");
        bookCard.classList.add("book");

        bookCard.innerHTML = `
            <h1>${myLibrary[i].title}</h1>
            <h2>${myLibrary[i].author}</h2>
            <div class="bookInfo">
                <h5>Pages: ${myLibrary[i].pages}</h5>
                <h5>Read: ${myLibrary[i].read}</h5>
            </div>
            <div class="bookButtons">
                <button class="delete" data-id="${myLibrary[i].id}">DELETE BOOK</button>
                <button class="readToggle" data-id="${myLibrary[i].id}">CHANGE READ STATUS</button>
            </div>
        `;

        let id = myLibrary[i].id;
        let hash = 0;
        for (let i = 0; i < id.length; i++) {
            hash = id.charCodeAt(i) + ((hash << 5) - hash);
        }

        let color = `hsl(${hash % 360}, 70%, 70%)`;

        bookCard.style.backgroundColor = color;

        library.appendChild(bookCard);
    }

    document.querySelectorAll(".delete").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.id;
            const bookIndex = myLibrary.findIndex(book => book.id === id);
            myLibrary.splice(bookIndex, 1);
            displayBooks();
        });
    });

    document.querySelectorAll(".readToggle").forEach(btn => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.id;
            const book = myLibrary.find(book => book.id === id);
            book.read = !book.read;
            displayBooks();
        });
    });
}

function addBook(){
    dialog.showModal();
}

function closeDialog(title, author, pages, read){
    addBookToLibrary(title, author, pages, read);
    displayBooks();

    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    document.getElementById("pages").value = "";
    document.getElementById("read").checked = false;

    dialog.close();
    document.getElementById("save").disabled = true;
}

myLibrary.push(
    new Book("Dievų miškas", "Balys Sruoga", 493, true),
    new Book("Altorių šešėly", "Vincas Mykolaitis-Putinas", 716, true),
    new Book("Miškais ateina ruduo", "Marius Katiliškis", 480, false),
    new Book("Sename dvare", "Šatrijos Ragana", 222, true)
);

displayBooks();