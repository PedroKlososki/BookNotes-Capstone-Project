-- Create tables on PgAdmin

CREATE TABLE books (
    id SERIAL PRIMARY KEY NOT NULL,
    book_name VARCHAR(100),
    author_name VARCHAR(100),
    cover_url TEXT
);

CREATE TABLE notes (
    id INTEGER REFERENCES books(id) UNIQUE NOT NULL,
    note TEXT,
    date_note DATE,
    stars INTEGER
);