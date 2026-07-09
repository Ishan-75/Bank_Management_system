import sqlite3
class Database:
    def __init__(self):
        self.connection = sqlite3.connect("bank.db",check_same_thread=False)
        self.cursor = self.connection.cursor()
    def create_table(self):
        self.cursor.execute("""
        CREATE TABLE IF NOT EXISTS accounts(
            account_no INT PRIMARY KEY,
            name TEXT NOT NULL,
            pin TEXT NOT NULL,
            balance REAL DEFAULT 0,
            pin_attempt INTEGER DEFAULT 0,
            status text,
            date DATE DEFAULT (DATE('now')),
            time TIME DEFAULT (TIME('now'))
        )                            
                            """)   
        self.cursor.execute("""
            CREATE TABLE IF NOT EXISTS transactions(
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                account_no INT,
                transaction_type TEXT,
                amount REAL,
               date DATE DEFAULT (DATE('now')),
            time TIME DEFAULT (TIME('now')),
                FOREIGN KEY(account_no)
                REFERENCES accounts(account_no)
            )
                            """)     
        self.cursor.execute("""
            CREATE TABLE IF NOT EXISTS admin(
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                username TEXT NOT NULL,
                password TEXT NOT NULL
            )
                            """)
        self.cursor.execute("SELECT * FROM admin")
        row = self.cursor.fetchone()
        if not row:
            self.cursor.execute("INSERT INTO admin (username,password)VALUES(?,?)",("admin@123","123456"))
            self.connection.commit()
        else:
            return
db = Database()