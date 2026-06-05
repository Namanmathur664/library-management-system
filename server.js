const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { Pool } = require('pg');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// PostgreSQL Connection Pool
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 5432,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'library_db',
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000
};

if (process.env.DATABASE_URL) {
  if (process.env.DATABASE_URL.startsWith('postgres://') || process.env.DATABASE_URL.startsWith('postgresql://')) {
    dbConfig.connectionString = process.env.DATABASE_URL;
  } else {
    console.warn('DATABASE_URL is set but not a PostgreSQL URL; ignoring it:', process.env.DATABASE_URL);
  }
}

console.log('PostgreSQL config:', {
  host: dbConfig.host,
  port: dbConfig.port,
  user: dbConfig.user,
  database: dbConfig.database,
  connectionString: dbConfig.connectionString ? '***REDACTED***' : undefined
});

const pool = new Pool(dbConfig);

async function query(sql, params = []) {
  const result = await pool.query(sql, params);
  return result.rows;
}

// ==================== USERS APIs ====================

// Get all users
app.get('/api/users', async (req, res) => {
  try {
    const users = await query('SELECT * FROM users ORDER BY created_at DESC');
    res.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// Get single user
app.get('/api/users/:id', async (req, res) => {
  try {
    const users = await query('SELECT * FROM users WHERE id = $1', [req.params.id]);
    if (users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(users[0]);
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// Add new user
app.post('/api/users', async (req, res) => {
  try {
    const { name, email, phone, address } = req.body;
    const result = await query(
      'INSERT INTO users (name, email, phone, address, membership_date, status) VALUES ($1, $2, $3, $4, CURRENT_DATE, $5) RETURNING id',
      [name, email, phone, address, 'active']
    );
    res.json({ id: result[0].id, message: 'User added successfully' });
  } catch (error) {
    console.error('Error adding user:', error);
    res.status(500).json({ error: 'Failed to add user' });
  }
});

// Update user
app.put('/api/users/:id', async (req, res) => {
  try {
    const { name, email, phone, address, status } = req.body;
    await query(
      'UPDATE users SET name = $1, email = $2, phone = $3, address = $4, status = $5 WHERE id = $6',
      [name, email, phone, address, status, req.params.id]
    );
    res.json({ message: 'User updated successfully' });
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ error: 'Failed to update user' });
  }
});

// Delete user
app.delete('/api/users/:id', async (req, res) => {
  try {
    await query('DELETE FROM users WHERE id = $1', [req.params.id]);
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

// ==================== BOOKS APIs ====================

// Get all books
app.get('/api/books', async (req, res) => {
  try {
    const books = await query('SELECT * FROM books ORDER BY created_at DESC');
    res.json(books);
  } catch (error) {
    console.error('Error fetching books:', error);
    res.status(500).json({ error: 'Failed to fetch books' });
  }
});

// Get single book
app.get('/api/books/:id', async (req, res) => {
  try {
    const books = await query('SELECT * FROM books WHERE id = $1', [req.params.id]);
    if (books.length === 0) {
      return res.status(404).json({ error: 'Book not found' });
    }
    res.json(books[0]);
  } catch (error) {
    console.error('Error fetching book:', error);
    res.status(500).json({ error: 'Failed to fetch book' });
  }
});

// Add new book
app.post('/api/books', async (req, res) => {
  try {
    const { title, author, isbn, category, publication_year, publisher, total_copies, price } = req.body;
    const result = await query(
      'INSERT INTO books (title, author, isbn, category, publication_year, publisher, total_copies, available_copies, price) VALUES ($1, $2, $3, $4, $5, $6, $7, $7, $8) RETURNING id',
      [title, author, isbn, category, publication_year, publisher, total_copies, price]
    );
    res.json({ id: result[0].id, message: 'Book added successfully' });
  } catch (error) {
    console.error('Error adding book:', error);
    res.status(500).json({ error: 'Failed to add book' });
  }
});

// Update book
app.put('/api/books/:id', async (req, res) => {
  try {
    const { title, author, isbn, category, publication_year, publisher, total_copies, price } = req.body;
    await query(
      'UPDATE books SET title = $1, author = $2, isbn = $3, category = $4, publication_year = $5, publisher = $6, total_copies = $7, price = $8 WHERE id = $9',
      [title, author, isbn, category, publication_year, publisher, total_copies, price, req.params.id]
    );
    res.json({ message: 'Book updated successfully' });
  } catch (error) {
    console.error('Error updating book:', error);
    res.status(500).json({ error: 'Failed to update book' });
  }
});

// Delete book
app.delete('/api/books/:id', async (req, res) => {
  try {
    await query('DELETE FROM books WHERE id = $1', [req.params.id]);
    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    console.error('Error deleting book:', error);
    res.status(500).json({ error: 'Failed to delete book' });
  }
});

// ==================== BORROWING RECORDS APIs ====================

// Get all borrow records
app.get('/api/borrows', async (req, res) => {
  try {
    const records = await query(`
      SELECT b.*, u.name as user_name, bk.title as book_title 
      FROM borrow_records b
      JOIN users u ON b.user_id = u.id
      JOIN books bk ON b.book_id = bk.id
      ORDER BY b.created_at DESC
    `);
    res.json(records);
  } catch (error) {
    console.error('Error fetching borrow records:', error);
    res.status(500).json({ error: 'Failed to fetch borrow records' });
  }
});

// Get borrow records by user
app.get('/api/borrows/user/:userId', async (req, res) => {
  try {
    const records = await query(`
      SELECT b.*, bk.title as book_title 
      FROM borrow_records b
      JOIN books bk ON b.book_id = bk.id
      WHERE b.user_id = $1
      ORDER BY b.created_at DESC
    `, [req.params.userId]);
    res.json(records);
  } catch (error) {
    console.error('Error fetching user borrow records:', error);
    res.status(500).json({ error: 'Failed to fetch borrow records' });
  }
});

// Borrow book
app.post('/api/borrows', async (req, res) => {
  try {
    const { user_id, book_id, due_date } = req.body;
    const books = await query('SELECT available_copies FROM books WHERE id = $1', [book_id]);
    if (books.length === 0 || books[0].available_copies <= 0) {
      return res.status(400).json({ error: 'Book not available' });
    }

    const result = await query(
      'INSERT INTO borrow_records (user_id, book_id, borrow_date, due_date, status) VALUES ($1, $2, CURRENT_DATE, $3, $4) RETURNING id',
      [user_id, book_id, due_date, 'active']
    );

    await query('UPDATE books SET available_copies = available_copies - 1 WHERE id = $1', [book_id]);

    res.json({ id: result[0].id, message: 'Book borrowed successfully' });
  } catch (error) {
    console.error('Error borrowing book:', error);
    res.status(500).json({ error: 'Failed to borrow book' });
  }
});

// Return book
app.put('/api/borrows/:id/return', async (req, res) => {
  try {
    const { fine } = req.body;
    const records = await query('SELECT * FROM borrow_records WHERE id = $1', [req.params.id]);
    if (records.length === 0) {
      return res.status(404).json({ error: 'Borrow record not found' });
    }

    await query(
      'UPDATE borrow_records SET return_date = CURRENT_DATE, status = $1, fine = $2 WHERE id = $3',
      ['returned', fine || 0, req.params.id]
    );

    await query('UPDATE books SET available_copies = available_copies + 1 WHERE id = $1', [records[0].book_id]);

    res.json({ message: 'Book returned successfully' });
  } catch (error) {
    console.error('Error returning book:', error);
    res.status(500).json({ error: 'Failed to return book' });
  }
});

// ==================== DASHBOARD API ====================

// Get dashboard statistics
app.get('/api/dashboard', async (req, res) => {
  try {
    const totalUsers = await query('SELECT COUNT(*) AS count FROM users');
    const totalBooks = await query('SELECT COUNT(*) AS count FROM books');
    const totalBorrows = await query('SELECT COUNT(*) AS count FROM borrow_records WHERE status = $1', ['active']);
    const overdue = await query('SELECT COUNT(*) AS count FROM borrow_records WHERE status = $1 OR (status = $2 AND due_date < CURRENT_DATE)', ['overdue', 'active']);
    const totalFines = await query('SELECT COALESCE(SUM(amount), 0) AS total FROM fines WHERE paid = false');

    res.json({
      totalUsers: parseInt(totalUsers[0].count, 10),
      totalBooks: parseInt(totalBooks[0].count, 10),
      activeBorrows: parseInt(totalBorrows[0].count, 10),
      overdueBooks: parseInt(overdue[0].count, 10),
      pendingFines: parseFloat(totalFines[0].total)
    });
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard data' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`✓ Library Management System server running on http://localhost:${PORT}`);
  console.log('Database: library_db');
  console.log('Press Ctrl+C to stop the server');
});
