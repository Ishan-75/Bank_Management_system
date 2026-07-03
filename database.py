import sqlite3
class Database:
    def __init__(self):
        self.connection = sqlite3.connect("bank.db")
        self.cursor = self.connection.cursor()
    def create_table(self):
        self.cursor.execute("""
        CREATE TABLE IF NOT EXISTS accounts(
            account_no INT PRIMARY KEY,
            name TEXT NOT NULL,
            pin TEXT NOT NULL,
            balance REAL DEFAULT 0,
            pin_attempt INTEGER DEFAULT 0
        )                            
                            """)   
        self.cursor.execute("""
            CREATE TABLE IF NOT EXISTS transactions(
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                account_no INT,
                transaction_type TEXT,
                amount REAL,
                date DATETIME DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY(account_no)
                REFERENCES accounts(account_no)
            )
                            """)     
        self.cursor.execute("""
            CREATE TABLE IF NOT EXISTS admin(
                id INTEGER PRIMARY KEY,
                username TEXT NOT NULL,
                password TEXT NOT NULL
            )
                            """)
db = Database()