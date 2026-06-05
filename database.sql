-- Library Management Database Schema for PostgreSQL

-- Create the database if it does not already exist.
-- Run the database creation step separately in psql if needed.

CREATE DATABASE library_db;
\c library_db;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  phone VARCHAR(15),
  address TEXT,
  membership_date DATE NOT NULL DEFAULT CURRENT_DATE,
  status VARCHAR(10) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Books Table
CREATE TABLE IF NOT EXISTS books (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  author VARCHAR(100) NOT NULL,
  isbn VARCHAR(20) UNIQUE,
  category VARCHAR(50),
  publication_year INT,
  publisher VARCHAR(100),
  total_copies INT NOT NULL DEFAULT 1,
  available_copies INT NOT NULL DEFAULT 1,
  price NUMERIC(10, 2),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Borrowing Records Table
CREATE TABLE IF NOT EXISTS borrow_records (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL,
  book_id INT NOT NULL,
  borrow_date DATE NOT NULL DEFAULT CURRENT_DATE,
  return_date DATE,
  due_date DATE NOT NULL,
  status VARCHAR(10) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'returned', 'overdue')),
  fine NUMERIC(10, 2) NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (book_id) REFERENCES books(id) ON DELETE CASCADE
);

-- Fine Records Table
CREATE TABLE IF NOT EXISTS fines (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL,
  borrow_record_id INT NOT NULL,
  amount NUMERIC(10, 2) NOT NULL DEFAULT 0,
  reason VARCHAR(255),
  paid BOOLEAN NOT NULL DEFAULT FALSE,
  paid_date DATE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (borrow_record_id) REFERENCES borrow_records(id) ON DELETE CASCADE
);

-- Sample Data for Books
INSERT INTO books (title, author, isbn, category, publication_year, publisher, total_copies, available_copies, price) VALUES
('The Great Gatsby', 'F. Scott Fitzgerald', '978-0-7432-7356-5', 'Fiction', 1925, 'Scribner', 5, 3, 10.99),
('To Kill a Mockingbird', 'Harper Lee', '978-0-06-112008-4', 'Fiction', 1960, 'J. B. Lippincott', 4, 2, 12.99),
('1984', 'George Orwell', '978-0-452-28423-4', 'Dystopian', 1949, 'Secker & Warburg', 6, 4, 13.99),
('Pride and Prejudice', 'Jane Austen', '978-0-14-143951-8', 'Romance', 1813, 'Penguin Classics', 3, 1, 11.99),
('The Catcher in the Rye', 'J.D. Salinger', '978-0-316-76948-0', 'Fiction', 1951, 'Little, Brown', 4, 3, 12.99),
('The Hobbit', 'J.R.R. Tolkien', '978-0-547-92822-1', 'Fantasy', 1937, 'Allen & Unwin', 5, 2, 14.99),
('Harry Potter and the Philosopher''s Stone', 'J.K. Rowling', '978-0-439-13959-0', 'Fantasy', 1997, 'Bloomsbury', 10, 5, 15.99),
('The Lord of the Rings', 'J.R.R. Tolkien', '978-0-544-92316-8', 'Fantasy', 1954, 'Allen & Unwin', 8, 4, 24.99);

-- Sample Data for Users
INSERT INTO users (name, email, phone, address, membership_date, status) VALUES
('John Doe', 'john@example.com', '555-1234', '123 Main St', '2024-01-15', 'active'),
('Jane Smith', 'jane@example.com', '555-5678', '456 Oak Ave', '2024-02-20', 'active'),
('Bob Johnson', 'bob@example.com', '555-9012', '789 Pine Rd', '2024-03-10', 'active'),
('Alice Brown', 'alice@example.com', '555-3456', '321 Elm St', '2024-04-05', 'active');

-- Indexes for Performance
CREATE INDEX idx_user_email ON users(email);
CREATE INDEX idx_book_title ON books(title);
CREATE INDEX idx_borrow_user ON borrow_records(user_id);
CREATE INDEX idx_borrow_book ON borrow_records(book_id);
CREATE INDEX idx_borrow_status ON borrow_records(status);
