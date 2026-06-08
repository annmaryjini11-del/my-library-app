let books = [];

let editIndex = -1;


function addBook() {

   const title =
document.getElementById("bookTitle").value;

const author =
document.getElementById("bookAuthor").value;

const status =
document.getElementById("bookStatus").value;

const rating =
document.getElementById("bookRating").value;

const notes =
document.getElementById("bookNotes").value;

const cover =
document.getElementById("bookCover").value;

console.log("Cover URL:", cover);

    if (title == "") {
        alert("Please enter a book title");
        return;
    }

    // 🟡 UPDATE MODE
    if (editIndex !== -1) {

        books[editIndex] = {
            title,
            author,
            status,
            rating,
            notes
        };

        editIndex = -1;

       document.querySelector("button").style.background = "";

    } 
    // 🟢 ADD MODE
    else {

        books.push({
            title,
            author,
            status,
            rating,
            notes,
            cover
        });
    }

    localStorage.setItem("myBooks", JSON.stringify(books));

    displayBooks();
    updateStats();

    clearForm();
}

function clearForm() {

    document.getElementById("bookTitle").value = "";
    document.getElementById("bookAuthor").value = "";
    document.getElementById("bookStatus").selectedIndex = 0;
    document.getElementById("bookRating").selectedIndex = 4;
    document.getElementById("bookNotes").value = "";
}

function displayBooks() {

    const wantList = document.getElementById("wantList");
    const readingList = document.getElementById("readingList");
    const finishedList = document.getElementById("finishedList");

    wantList.innerHTML = "";
    readingList.innerHTML = "";
    finishedList.innerHTML = "";

    books.forEach((book, index) => {

        const item = document.createElement("li");

        // ----- CONTENT -----
        let content = "";

        if (book.cover) {
            content += `<img src="${book.cover}" class="book-cover">`;
        }

        content += `
            <div class="book-title">${book.title}</div>
            <div class="book-author">by ${book.author}</div>
            <div>Status: ${book.status}</div>
        `;

        if (book.status === "Reading") {
            if (book.notes) {
                content += `<div>Notes: ${book.notes}</div>`;
            }
        }

        if (book.status === "Finished") {
            content += `<div>Rating: ${book.rating}/5</div>`;
            if (book.notes) {
                content += `<div>Notes: ${book.notes}</div>`;
            }
        }

        item.innerHTML = content;

        // ----- BUTTONS (ALWAYS OUTSIDE CONTENT) -----
        const btnContainer = document.createElement("div");
        btnContainer.className = "btn-container";

        const editButton = document.createElement("button");
        editButton.textContent = "✏️";
        editButton.onclick = () => editBook(index);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "🗑️";
        deleteButton.onclick = () => deleteBook(index);

        btnContainer.appendChild(editButton);
        btnContainer.appendChild(deleteButton);

        item.appendChild(btnContainer);

        // ----- PUT INTO CORRECT LIST -----
        if (book.status === "Want to Read") {
            wantList.appendChild(item);
        }
        else if (book.status === "Reading") {
            readingList.appendChild(item);
        }
        else {
            finishedList.appendChild(item);
        }
    });

    updateStats();
}

function deleteBook(index) {
    books.splice(index,1);

    localStorage.setItem(
        "myBooks",
        JSON.stringify(books)
    );

    displayBooks();
}

function editBook(index) {

    const book = books[index];

    document.getElementById("bookTitle").value = book.title;
    document.getElementById("bookAuthor").value = book.author;
    document.getElementById("bookStatus").value = book.status;
    document.getElementById("bookRating").value = book.rating;
    document.getElementById("bookNotes").value = book.notes;

    editIndex = index;

   document.querySelector("button").style.background = "#ffd28a";
}

const savedBooks=
localStorage.getItem("myBooks");

if (savedBooks) {
    
    books=JSON.parse(savedBooks);

    displayBooks();

}


function updateStats() {

    let finishedCount = 0;
    let readingCount = 0;
    let wantToReadCount = 0;

    let totalRating = 0;
    let ratedBooks = 0;

    for (let book of books) {

        if (book.status === "Finished") {
            finishedCount++;
        }
        else if (book.status === "Reading") {
            readingCount++;
        }
        else {
            wantToReadCount++;
        }

        if (book.rating) {
            totalRating += Number(book.rating);
            ratedBooks++;
        }
    }

    let averageRating = 0;

    if (ratedBooks > 0) {
        averageRating =
        (totalRating / ratedBooks).toFixed(1);
    }

    const stats =
    document.getElementById("stats");

    stats.innerHTML =
    `
    Total Books: ${books.length}<br>
    Finished: ${finishedCount}<br>
    Reading: ${readingCount}<br>
    Want To Read: ${wantToReadCount}<br>
    Average Rating: ${averageRating}/5
    `;
}

let statsVisible = false;

function toggleStats() {

    statsVisible = !statsVisible;

    document.getElementById("stats").style.display =
        statsVisible ? "block" : "none";

    if (statsVisible) {
        updateStats();
    }
}