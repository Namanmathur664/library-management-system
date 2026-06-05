# Quick Start Guide - Library Management System

## Prerequisites Check
Before starting, make sure you have:
1. ✓ PostgreSQL installed and running
2. ✓ Node.js installed (v14+)
3. ✓ npm available

## Step-by-Step Setup (Windows)

### 1. Open Command Prompt or PowerShell
- Press `Win + R`
- Type `cmd` or `powershell`
- Navigate to your project folder

### 2. Create PostgreSQL Database
Open psql or a PostgreSQL client:

```sql
-- Run the contents of database.sql in PostgreSQL
```

**Alternative (Command Line):**
```bash
psql -U postgres -f database.sql
```

### 3. Install Node.js Dependencies
```bash
npm install
```

This will install:
- express (web server)
- pg (PostgreSQL database connection)
- cors (cross-origin requests)
- body-parser (request parsing)
- nodemon (optional, for development)

### 4. Start the Server
```bash
npm start
```

Expected output:
```
✓ Library Management System server running on http://localhost:3000
Database: library_db
Press Ctrl+C to stop the server
```

### 5. Open in Browser
Open your web browser and go to:
```
http://localhost:3000
```

## Troubleshooting Quick Fixes

### PostgreSQL Connection Error
**Problem:** Error connecting to database
**Solution:**
1. Check PostgreSQL is running
2. Verify username/password in server.js or .env
3. Run: `psql -U postgres` to test connection

### Port 3000 Already in Use
**Problem:** Address already in use
**Solution:**
1. Either close other app using port 3000
2. Or change PORT in server.js and .env

### Dependencies Installation Failed
**Problem:** npm install error
**Solution:**
1. Delete `node_modules` folder
2. Delete `package-lock.json` file
3. Run: `npm install` again

### Can't Access http://localhost:3000
**Problem:** Page not found
**Solution:**
1. Ensure server is still running in terminal
2. Check browser console (F12) for errors
3. Try: `http://localhost:3000/` (with trailing slash)

## Default Sample Data

After setup, you can immediately:
- ✓ View 8 pre-loaded books
- ✓ View 4 sample library members
- ✓ Borrow and return books
- ✓ Manage fines

## First Time Usage

### Try This Flow:
1. **View Dashboard** - Check statistics
2. **Browse Books** - See available books
3. **View Members** - Check registered members
4. **Borrow a Book** - Select member → Select book → Set due date
5. **Return a Book** - Click return on active borrowing
6. **Check Fines** - See any outstanding charges

## Default Features Available

| Feature | Available | How to Use |
|---------|-----------|-----------|
| Add Books | ✓ | Books tab → Add New button |
| Add Members | ✓ | Members tab → Add New button |
| Borrow Books | ✓ | Borrowings tab → Borrow Book button |
| Return Books | ✓ | Borrowings tab → Return button |
| Search | ✓ | Search box in each section |
| Dark Mode | ✓ | Moon icon in header |
| View Dashboard | ✓ | Dashboard tab |

## Running in Development Mode (Optional)

For automatic server restart on file changes:

1. Install nodemon globally (one time):
```bash
npm install -g nodemon
```

2. Start with nodemon:
```bash
nodemon server.js
```

## Stopping the Server

Press `Ctrl + C` in the terminal window where the server is running.

## Need Help?

1. **Check the README.md** - Full documentation
2. **Browser Console** - Press F12 to see errors
3. **Server Console** - Check terminal for error messages
6. **pgAdmin or psql** - Verify data is saved

## Database Reset

To reset the database with fresh sample data:

1. Open psql
2. Run: `DROP DATABASE library_db;`
3. Run all commands from database.sql again

## Important Notes

- ⚠️ Default PostgreSQL password is empty if using trust authentication. Add password if needed and update server.js or `.env`
- ⚠️ Keep server running while using the application
- ⚠️ Backend and Frontend must be on same machine for default setup
- ⚠️ Change CORS settings in server.js if accessing from different machine

## Next Steps

After successful setup:
1. Explore all features in the dashboard
2. Add your own books and members
3. Test the borrowing system
4. Check the README.md for advanced features
5. Read the code comments for customization options

## Performance Tips

- Close unused browser tabs
- Clear browser cache if having issues
- Restart PostgreSQL if server becomes slow
- Check available disk space

## Customization

To modify:
- **Colors**: Edit CSS variables in public/styles.css (line 1-11)
- **Database**: Edit database.sql before running
- **API Endpoints**: Edit server.js routes
- **UI Layout**: Edit public/index.html

---

**Congratulations!** Your Library Management System is ready! 🎉
