## 🛠️ Backend (Node.js + MySQL)

### `README.md`

# User Management API (Backend)

A Node.js REST API that serves a user list stored in a MySQL database, mimicking the DummyJSON structure.

## 🚀 Features
- **REST Endpoint:** `GET /users` fetches all records from the database.
- **Security:** Uses environment variables and connection pooling.
- **Error Handling:** Graceful handling of database connection issues.
- **CORS Enabled:** Configured for seamless frontend integration.

## 🛠️ Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MySQL
- **Driver:** mysql2 (Promise-based)

## 📦 Installation & Setup

1. **Navigate to the directory:**
   ```bash
   cd backend

2. Install dependencies:
    npm install

3. Configure Environment:
    Create a .env file in the root:

    DB_HOST=localhost
    DB_USER=root
    DB_PASS=your_password
    DB_NAME=avivo_user_db
    PORT=3001

4. Initialize Database:
Run the provided init.sql script in your MySQL terminal or Workbench:

mysql -u root -p < init.sql

5. Start the server:
node server.js


API Endpoints

GET /users: Returns a JSON array of all users.

1. **Database First:** Ensure MySQL is running and the `init.sql` has been executed.
2. **Start Backend:** Navigate to `/backend`, run `npm install`, then `node server.js`.
3. **Start Frontend:** Navigate to `/frontend`, run `npm install`, then `npm run dev`.
4. **View App:** Open the URL provided by Vite (usually `http://localhost:5173`).