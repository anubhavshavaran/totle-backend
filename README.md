# Totle Backend Internship - Round 1 Coding Submission

This is a Topic Retrieval API built with Node.js and Express. It retrieves topics from a local JSON file, supports case-insensitive search, and dynamic sorting.

## Repository Link
(https://github.com/anubhavshavaran/totle-backend)

## Features
- **Search:** Filter topics by name using `?search=<query>`.
- **Sort:** Sort topics dynamically by `name`, `category`, or `id` using `?sort=<field>`.
- **Error Handling:** Manages file read errors and invalid requests.
- **Configuration:** Port is configurable via environment variables.

## Workflow Process
1. **Setup:** Initialized a Node.js project and installed `express`, `cors`, and `dotenv`.
2. **Data:** Created a `/data/topics.json` file to act as the database.
3. **Development:** - Created an Express server using ES Modules (`import` syntax).
   - Configured `dotenv` to manage the `PORT` securely.
   - Implemented the `fs` module to read the JSON file asynchronously.
   - Added logic to filter the array based on the `search` query param.
   - Added logic to sort the array by `name`, `category`, or `id`.
4. **Testing:** Verified endpoints using Postman.

## Configuration
Create a file named `.env` in the root directory of the project and add your port:

## How to Run
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Create a `.env` file.
4. Add an environment variable to `.env` file:
   ```bash
   PORT=3000
5. Start the server: 
   ```bash
   node src/index.js

## Test endpoints
1. http://localhost:3000/api/topics?search=node
2. http://localhost:3000/api/topics?search=e&sort=name
3. http://localhost:3000/api/topics?sort=category
