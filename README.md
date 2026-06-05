# Library Management System

A comprehensive library management database system with PostgreSQL backend and a modern, responsive HTML/CSS/JavaScript interface.

## Features

### Core Features
- **Books Management**: Add, edit, delete books with details (title, author, ISBN, category, publication year, publisher, price)
- **Member Management**: Manage library members with their contact information and membership status
- **Borrowing System**: Track book borrowings, returns, and due dates
- **Fine Management**: Calculate and track late fees for overdue books
- **Dashboard**: Real-time statistics showing total members, books, active borrowings, and overdue items

### User Interface Features
- Clean, modern, and responsive design
- Dark mode support
- Real-time search functionality
- Toast notifications for actions
- Mobile-friendly layout
- Easy-to-use modal forms

## System Requirements

- **Node.js** (v14 or higher)
- **PostgreSQL** (v12 or higher)
- **npm** (comes with Node.js)
- **Modern web browser** (Chrome, Firefox, Safari, Edge)

## Installation & Setup

### Step 1: Set Up PostgreSQL Database

1. Open psql or a PostgreSQL client
2. Run the SQL script to create the database and tables:

```bash
# Run the SQL script with psql
psql -U postgres -f database.sql
```

**Default credentials used in the script:**
- Host: localhost
- User: postgres
- Password: (empty if not set)
- Database: library_db

### Step 2: Update Database Connection (if needed)

Edit `server.js` and update the PostgreSQL connection settings if needed:

```javascript
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 5432,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'library_db'
});
```

### Step 3: Install Dependencies

Navigate to the project folder and install Node.js packages:

```bash
cd "library management data base"
npm install
```

### Step 4: Start the Server

Start the Node.js backend server:

```bash
npm start
```

You should see:
```
✓ Library Management System server running on http://localhost:3000
Database: library_db
```

### Step 5: Access the Application

Open your web browser and go to:
```
http://localhost:3000
```

## Project Structure

```
library management data base/
├── database.sql           # PostgreSQL database schema and sample data
├── package.json           # Node.js dependencies
├── server.js              # Express.js backend server
├── public/
│   ├── index.html         # Main HTML interface
│   ├── styles.css         # CSS styling
│   └── script.js          # JavaScript functionality
└── README.md              # This file
```

## API Endpoints

### Users
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get single user
- `POST /api/users` - Add new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Books
- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get single book
- `POST /api/books` - Add new book
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book

### Borrowing Records
- `GET /api/borrows` - Get all borrow records
- `GET /api/borrows/user/:userId` - Get user's borrow history
- `POST /api/borrows` - Borrow a book
- `PUT /api/borrows/:id/return` - Return a book

### Dashboard
- `GET /api/dashboard` - Get dashboard statistics
- `GET /api/health` - Check server health

## Usage Guide

### 1. Dashboard
- View library statistics at a glance
- See total members, books, active borrowings, and overdue items

### 2. Books Management
- **Add Book**: Click "Add New" button to add a new book
- **Edit Book**: Click "Edit" button next to a book
- **Delete Book**: Click "Delete" button to remove a book
- **Search**: Use the search bar to find books by title or author

### 3. Members Management
- **Add Member**: Click "Add New" button to register a new library member
- **Edit Member**: Click "Edit" button to update member details
- **Delete Member**: Click "Delete" button to remove a member
- **Search**: Use the search bar to find members by name or email

### 4. Borrowing Records
- **Borrow Book**: Click "Borrow Book" button to create a new borrowing record
  1. Select member from dropdown
  2. Select book from dropdown (only available books shown)
  3. Set due date (default is 14 days from today)
  4. Click "Borrow"
- **Return Book**: Click "Return" button next to active borrowings
  1. Enter any fine amount if applicable
  2. Click "Return Book"
- **Search**: Use the search bar to find borrowing records

### 5. Fine Management
- View all fines with status (paid/pending)
- See total pending fines amount
- Mark fines as paid using the action button

## Database Schema

### users
- id: Primary Key
- name: Member's full name
- email: Unique email address
- phone: Contact number
- address: Physical address
- membership_date: Date of registration
- status: active/inactive

### books
- id: Primary Key
- title: Book title
- author: Author name
- isbn: ISBN number (unique)
- category: Book category
- publication_year: Year published
- publisher: Publisher name
- total_copies: Total copies in library
- available_copies: Copies available for borrowing
- price: Book price

### borrow_records
- id: Primary Key
- user_id: Foreign Key to users
- book_id: Foreign Key to books
- borrow_date: Date book was borrowed
- return_date: Date book was returned
- due_date: Expected return date
- status: active/returned/overdue
- fine: Any late fees

### fines
- id: Primary Key
- user_id: Foreign Key to users
- borrow_record_id: Foreign Key to borrow_records
- amount: Fine amount
- reason: Reason for fine
- paid: Payment status (0/1)
- paid_date: Date fine was paid

## Sample Data

The database comes with sample data:

**Books:**
- The Great Gatsby
- To Kill a Mockingbird
- 1984
- Pride and Prejudice
- The Catcher in the Rye
- The Hobbit
- Harry Potter and the Philosopher's Stone
- The Lord of the Rings

**Users:**
- John Doe
- Jane Smith
- Bob Johnson
- Alice Brown

## Troubleshooting

### Server Won't Start
- Make sure PostgreSQL is running
- Check that port 3000 is not in use
- Verify database credentials in `server.js` or `.env`
- Run `npm install` again if dependencies aren't installed

### Can't Connect to Database
- Verify PostgreSQL is running
- Check if database "library_db" exists
- Run the `database.sql` script again
- Ensure correct username and password in `server.js` or `.env`

### Books Not Showing in Borrow Modal
- Make sure books have available_copies > 0
- Refresh the page
- Check browser console for errors (F12)

### Getting 404 Errors
- Ensure backend server is running on port 3000
- Check that API_BASE in script.js is correct
- Verify all routes in server.js are properly defined

## Features Overview

### Dashboard Statistics
- **Total Members**: Count of all registered library members
- **Total Books**: Count of unique books in library
- **Active Borrows**: Currently borrowed books not yet returned
- **Overdue Books**: Books not returned by due date
- **Pending Fines**: Total outstanding fines

### Search Functionality
- Real-time search across all tables
- Search by multiple fields simultaneously
- Case-insensitive matching

### Dark Mode
- Toggle between light and dark themes
- Preference is saved in browser's local storage
- Automatically applied on page reload

## License

This project is open source and available for educational and commercial use.

## Support

For issues or questions, check:
1. Browser console (F12) for error messages
2. Server console output for backend errors
3. PostgreSQL connection settings
4. Ensure all required files are in place

## Future Enhancements

Possible improvements:
- User authentication and role-based access
- Advanced reporting and analytics
- Barcode scanning for books
- Email notifications for due dates
- Export to PDF/Excel
- Mobile app version
- Advanced search filters
- Book reviews and ratings
- Waitlist functionality
- Integration with external book databases

---

Created with ❤️ for efficient library management
#   l i b r a r y - m a n a g e m e n t - s y s t e m  
 