# Installation Instructions - Library Management System

## Complete Setup Guide

### System Requirements
- **Operating System**: Windows, macOS, or Linux
- **PostgreSQL**: Version 12 or higher
- **Node.js**: Version 14.0 or higher
- **npm**: Comes with Node.js
- **Browser**: Any modern browser (Chrome, Firefox, Safari, Edge)
- **RAM**: Minimum 2GB
- **Disk Space**: Minimum 500MB

## Part 1: PostgreSQL Installation & Setup

### Option A: PostgreSQL on Windows (Easy Method)

#### Step 1: Download PostgreSQL
1. Go to: https://www.postgresql.org/download/windows/
2. Click "Download" for PostgreSQL
3. Choose the Windows installer
4. Run the installer

#### Step 2: Install PostgreSQL
1. Run the installer
2. Choose the default installation options
3. Set username: `postgres`
4. Leave password empty if you prefer local trust auth, or set your own
5. Install as Windows Service
6. Start PostgreSQL Service

#### Step 3: Verify Installation
Open Command Prompt and run:
```bash
psql -U postgres
```
- If password is empty, press Enter
- You should see: `postgres=#`
- Type `\q` to quit

### Option B: Using Existing PostgreSQL
If PostgreSQL is already installed:
1. Start PostgreSQL Service (via Services app)
2. Verify connection with: `psql -U postgres`

---

## Part 2: Create Database

### Step 1: Locate database.sql
The file is in: `library management data base\database.sql`

### Step 2A: Import Using Command Line (Recommended)

#### For Windows Command Prompt:
```bash
# Navigate to project folder
cd "C:\Users\Naman\OneDrive\Desktop\library management data base"

# Create database
psql -U postgres -f database.sql
```

#### If PostgreSQL password is set:
```bash
psql -U postgres -W -f database.sql
```

#### For PowerShell:
```powershell
Get-Content database.sql | psql -U postgres
```

### Step 2B: Import Using pgAdmin or a SQL Client (Alternative)

1. Open pgAdmin or your PostgreSQL client
2. Create a connection to your PostgreSQL server
3. Open a new query tool/window
4. Load `database.sql`
5. Execute the script
6. Confirm the database and tables were created successfully

### Step 2C: Verify Database Creation

Open PostgreSQL command line:
```bash
psql -U postgres
```

Then run:
```sql
\l
\c library_db
\dt
SELECT COUNT(*) FROM books;
SELECT COUNT(*) FROM users;
```

Expected output:
- 4 tables: users, books, borrow_records, fines
- 8 books
- 4 users

---

## Part 3: Node.js Setup

### Step 1: Download Node.js
1. Go to: https://nodejs.org/
2. Click "LTS" (Long Term Support)
3. Run installer
4. Accept all defaults
5. Restart computer (optional but recommended)

### Step 2: Verify Installation
Open Command Prompt:
```bash
node --version
npm --version
```

You should see version numbers.

---

## Part 4: Install Project Dependencies

### Step 1: Open Command Prompt
```bash
# Navigate to project folder
cd "C:\Users\Naman\OneDrive\Desktop\library management data base"
```

### Step 2: Install Dependencies
```bash
npm install
```

This will download and install:
- express
- pg
- cors
- body-parser
- nodemon (optional)

Wait for completion. You should see:
```
added XX packages in Xs
```

---

## Part 5: Configure Database Connection

### Step 1: Open server.js in Text Editor
1. Open: `server.js`
2. Find lines 9-16 (PostgreSQL connection settings)

### Step 2: Update Credentials (if needed)

Current settings:
```javascript
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 5432,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'library_db'
});
```

If you set a PostgreSQL password:
```javascript
password: 'YourPostgresPassword',  // ← Add your password here
```

Save the file (Ctrl + S).

---

## Part 6: Start the Server

### Step 1: Open Command Prompt
Navigate to project folder:
```bash
cd "C:\Users\Naman\OneDrive\Desktop\library management data base"
```

### Step 2: Start Server
```bash
npm start
```

Expected output:
```
✓ Library Management System server running on http://localhost:3000
Database: library_db
Press Ctrl+C to stop the server
```

### Step 3: Verify Server
1. Keep this window open
2. Open web browser
3. Go to: `http://localhost:3000`

You should see the Library Management System interface!

---

## Part 7: Test the Application

### Quick Test
1. Go to **Dashboard** tab
   - Should show: 4 members, 8 books, 0 active borrows
2. Go to **Books** tab
   - Should show 8 sample books
3. Go to **Members** tab
   - Should show 4 sample members
4. Try **Borrowing**:
   - Click "Borrow Book"
   - Select a member
   - Select a book
   - Click Borrow
5. Go to **Borrowing Records**
   - Should show the borrowed book

---

## Troubleshooting

### Error: "ECONNREFUSED"
**Problem**: Can't connect to PostgreSQL
**Solution**:
1. Start PostgreSQL Service
2. Check username/password in server.js or `.env`
3. Verify `database.sql` was imported

### Error: "Port 3000 already in use"
**Problem**: Another app is using port 3000
**Solution**:
1. Close other Node.js apps
2. Or change PORT in server.js to 3001
3. Access at http://localhost:3001

### Error: "Module not found"
**Problem**: Dependencies not installed
**Solution**:
```bash
npm install
```

### PostgreSQL Command Not Found
**Problem**: psql is not in system PATH
**Solution**:
1. Add PostgreSQL `bin` folder to PATH
2. Or use full path:
```bash
"C:\Program Files\PostgreSQL\15\bin\psql" -U postgres
```

### No Data Showing
**Problem**: Database.sql not imported
**Solution**:
1. Run database.sql again
2. Verify tables exist: `SHOW TABLES;`
3. Count records: `SELECT * FROM books;`

### Connection Timeout
**Problem**: Server takes too long to respond
**Solution**:
1. Check PostgreSQL is running
2. Check server console for errors
3. Restart both PostgreSQL and Node server

---

## Uninstallation

To remove the system:

```bash
# Stop the server (press Ctrl+C)

# Delete node_modules (optional, frees up space)
rmdir /s node_modules

# Delete database (from PostgreSQL)
psql -U postgres
DROP DATABASE library_db;
\q

# Delete project folder (if desired)
rmdir /s "library management data base"
```

---

## Advanced Configuration

### Change Port Number
Edit `server.js`, line 4:
```javascript
const PORT = 3000;  // Change to 3001 or any free port
```

### Change Database Name
Edit `server.js` or `.env` to update the database name:
```javascript
database: 'library_db',  // Change to your preferred name
```
And update `database.sql`, line 1:
```sql
CREATE DATABASE library_db;
```

### Add PostgreSQL Password
Edit `server.js` or `.env`, then restart the server:
```javascript
password: 'your_new_password',  // Add password here
```

---

## Development Mode (Optional)

For automatic server restart when files change:

```bash
npm install -g nodemon
nodemon server.js
```

---

## Performance Optimization

### For Better Performance:
1. Close unused browser tabs
2. Clear browser cache
3. Ensure PostgreSQL has enough RAM
4. Check disk space is available

### For Production:
1. Add user authentication
2. Set strong PostgreSQL password
3. Use environment variables
4. Enable HTTPS/SSL
5. Set up proper backups

---

## Backup & Recovery

### Backup Database:
```bash
pg_dump -U postgres library_db > backup.sql
```

### Restore from Backup:
```bash
psql -U postgres library_db < backup.sql
```

---

## Next Steps

1. ✅ Complete installation
2. ✅ Run the application
3. ✅ Read README.md for features
4. ✅ Explore the interface
5. ✅ Add your own data
6. ✅ Customize as needed

---

## Getting Help

If stuck:
1. Check error message in console (F12)
2. Read the specific troubleshooting section
3. Verify all files are in correct location
4. Ensure PostgreSQL and Node.js are running
5. Try restarting both services

---

**Installation Complete!** 🎉

Your Library Management System is ready to use.

Start with: `npm start` and open http://localhost:3000
