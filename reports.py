class ReportManager:
    def __init__(self,db):
        self.db = db
    def total_account(self):
        self.db.cursor.execute("SELECT COUNT(*) FROM accounts")
        count =  self.db.cursor.fetchone()
        print(f"Total Account:{count[0]}")
    
    def total_bank_balance(self):
        self.db.cursor.execute("SELECT SUM(balance) FROM accounts")
        count =  self.db.cursor.fetchone()
        print(f"Total bank balance:{count[0]}")
    def highest_balance(self):
        self.db.cursor.execute("SELECT MAX(balance) FROM accounts")
        count =  self.db.cursor.fetchone()
        print(f"Highest balance:{count[0]}")
    def lowest_balance(self):
        self.db.cursor.execute("SELECT MIN(balance) FROM accounts")
        count =  self.db.cursor.fetchone()
        print(f"lowest balance:{count[0]}")
    def average_balance(self):
        self.db.cursor.execute("SELECT AVG(balance) FROM accounts")
        avg =  self.db.cursor.fetchone()
        print(f"Average Balance:{avg[0]}")
    def total_deposit(self):
        self.db.cursor.execute("SELECT SUM(amount) FROM transactions WHERE transaction_type = 'deposit'")
        count = self.db.cursor.fetchone()
        print(f"Total Deposit:{count[0]}")
    def total_withdraw(self):
        self.db.cursor.execute("SELECT SUM(amount) FROM transactions WHERE transaction_type = 'withdraw'")
        count = self.db.cursor.fetchone()
        print(f"Total Withdrawal:{count[0]}")
    def total_transferOut(self):
        self.db.cursor.execute("SELECT SUM(amount) FROM transactions WHERE transaction_type = 'Transfer Out'")
        count = self.db.cursor.fetchone()
        print(f"Total Tansfer Out:{count[0]}")
    def total_transferIn(self):
        self.db.cursor.execute("SELECT SUM(amount) FROM transactions WHERE transaction_type = 'Transfer In'")
        count = self.db.cursor.fetchone()
        print(f"Total Tansfer In:{count[0]}")
        
    def view_all_accounts(self):
        self.db.cursor.execute("SELECT * from accounts")
        rows = self.db.cursor.fetchall()
        for account in rows:
            print(f"Account No.:{account[0]}\nName:{account[1]}\nBalance:{account[3]}")
            print("===================++===================")
        
        