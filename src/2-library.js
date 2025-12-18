// Problem 2: Composition - Library and Book
// Implement your Book and Library classes below

class Book {
    constructor(title, author, isbn) {
        this.title = title
        this.author = author
        this.isbn = isbn
        this.isAvailable = true
    }
}
const book1 = new Book("The Great Gatsby", "F. Scott Fitzgerald", "978-0743273565");
const book2 = new Book("To Kill a Mockingbird", "Harper Lee", "978-0061120084");
const book3 = new Book("1984", "George Orwell", "978-0451524935");

console.log(book1);
// Book { title: "The Great Gatsby", author: "F. Scott Fitzgerald", isbn: "978-0743273565", isAvailable: true }
console.log(book2.isAvailable); // true
class Library {
    #books = []
    #checkedOut = []
    constructor(name) {
        this.name = name
    }
    getBooks() {
        return [...this.#books]
    }
    getCheckedOut() {
        return [...this.#checkedOut]
    }
    addBook(book) {
        return this.#books.push(book)
    }
    checkoutBook(title) {
        let currBook = this.#books.find((book) => book.title === title)
        // find is looping through starters, parameters represent each player, if play.name passed through = aname in the players {} 
        if (!currBook) {
            return false
        }
        let index = this.#books.indexOf(currentPlayer)
        this.#books.splice(index, 1)
        this.#checkedOut.push(currentPlayer)
        return true
    }
    returnBook(title) {

    }

}

module.exports = { Book, Library };
