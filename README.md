# CRUD Booklist — Frank Solomon

SDC360 Guided Practice 4.3. Each row has a Delete button that removes that book from MongoDB. This MEAN application reads books from MongoDB and adds books through a six-field Angular form. A successful save returns to the list.

## Run locally

Start MongoDB on port 27017. From the repository root, run the following commands with Node 18 and npm.

```sh
cd mean-crud-booklist
npm ci
npm ci --prefix node-rest-api
node ../scripts/seed.cjs
npm start
```

Open http://localhost:4200. The Express API runs on port 8000 and uses the books collection in mean-booklist. The seed script adds missing starter records without replacing existing books.

## Screenshots

The verification workflow runs both servers against a fresh MongoDB instance. It creates a book by Frank Solomon, clicks Delete on that row, and checks after reload that every original row remains.

![Book list before deleting the Frank Solomon book](01-before-delete.png)

![Book list after deleting the Frank Solomon book and reloading](02-after-delete.png)
