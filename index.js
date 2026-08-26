import express from "express";
import bodyParser from "body-parser";
import pg from "pg";

const app = express();
const port = 3000;

// Database settings || Change to your PostgreSQL settings
const db = new pg.Client({
  user: YOUR_USER,
  host: YOUR_HOST,
  database: DATABASE,
  password: YOUR_PASSWORD,
  port: PORT,
});

app.use(bodyParser.urlencoded({ extended: true}));
app.use(express.static("public"));

db.connect();

// function to return filtered books
async function returnBooks(name = '', star = 0, recency = 'ASC') {
  const parahm = [];
  const conditions = [];

  if (name) {
    parahm.push(`${name.toLowerCase()}`);
    conditions.push(`LOWER(books.book_name) LIKE '%' || ($${parahm.length}) || '%'`)
  }

  if (star > 0) {
    parahm.push(star);
    conditions.push(`notes.stars = $${parahm.length}`);
  }

  const searchName = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const orderBy = recency.toUpperCase() === "DESC" ? "DESC" : "ASC";

  // const searchName = `WHERE LOWER(books.book_name) LIKE '%${name.toLowerCase()}%'`;
  // const searchStar = (star) ? ` AND  ${star} = notes.stars` : '';
  // const orderBy = `ORDER BY notes.date_note ${recency}`;

  const result = await db.query(`
    SELECT books.id, books.book_name, books.author_name, books.cover_url, notes.note, notes.date_note, notes.stars 
    FROM books 
    JOIN notes 
    ON notes.id = books.id 
    ${searchName}
    ORDER BY notes.date_note ${orderBy};
    `, parahm);
  const books = result.rows;
  return books;
}


// display all notes
app.get("/", async (req, res) => {
  const book_name = '';
  const stars = 0;
  const recency = "ASC";

  const books = await returnBooks(book_name, stars, recency);
  
  res.render("index.ejs", {
    recency: recency,
    star: stars,
    books: books
  });
});

// filter notes (name, rating, recency)
app.post("/search", async (req, res) => {
  const book_name = (req.body.book_name) ? req.body.book_name : '';
  const stars = (req.body.star) ? parseInt(req.body.star) : 0;
  const recency = (req.body.recency) ? req.body.recency : "ASC";
  console.log(book_name);
  console.log(stars);
  console.log(recency);

  const books = await returnBooks(book_name, stars, recency);
  console.log(books);

  res.render("index.ejs", {
    recency: recency,
    star: stars,
    books: books
  });
});

// Render New.ejs to user
app.get("/new", (req, res) => {
  res.render("new.ejs");
});

// Logic to get all inputs from user and create new note on Database
app.post("/new", async (req, res) => {
  const book = req.body.book_name;
  const author = req.body.author_name;
  const isbn = req.body.isbn;
  const text = req.body.note;
  const star = parseInt(req.body.star);

  const date = new Date();
  const textDate = `${date.getFullYear()}-${date.getMonth()+1}-${date.getDate()}`

  try {
    const result = await db.query("INSERT INTO books (book_name, author_name, cover_url) VALUES ($1, $2, $3) RETURNING *", [book, author, isbn]);
    const id = result.rows[0].id;
    await db.query("INSERT INTO notes VALUES ($1, $2, $3, $4)", [id, text, textDate, star]);
    res.redirect("/");
  } catch (error) {
    alert("Something gets wrong. \nBook wasn't added.");
    res.redirect("/");
  }
})

// Render New.ejs in edit mode send book data
app.post("/edit", async (req, res) => {
  const id = parseInt(req.body.id);

  try {
    const result = await db.query(`
      SELECT books.id, books.book_name, books.author_name, books.cover_url, notes.note, notes.date_note, notes.stars
      FROM books
      JOIN notes
      ON notes.id = books.id
      WHERE books.id = ($1);
      `, [id]);
    const books = result.rows[0];
    console.log(books);
    res.render("new.ejs", { data : books });

  } catch (error) {
    res.redirect("/");
  }

});

app.post("/edit/save", async (req, res) => {
  const id = parseInt(req.body.id);
  const book = req.body.book_name;
  const author = req.body.author_name;
  const isbn = req.body.isbn;
  const text = req.body.note;
  const star = parseInt(req.body.star);

  try {
    await db.query("UPDATE books SET book_name = ($1), author_name = ($2), cover_url = ($3) WHERE id = ($4)", [book, author, isbn, id]);
    await db.query("UPDATE notes SET note = ($1), stars = ($2) WHERE id = ($3)", [text, star, id]);
    res.redirect("/");
  } catch (error) {
    res.redirect("/");
  }
});

// delete note
app.post("/delete", async (req, res) => {
  const id = parseInt(req.body.id);

  try {
    await db.query("DELETE FROM notes WHERE id = ($1)", [id]);
    await db.query("DELETE FROM books WHERE id = ($1)", [id]);
    res.redirect("/");
  } catch (error) {
    res.redirect("/");
  }
});

app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
})