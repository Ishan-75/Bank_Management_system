from datetime import date
today = date.today()
class ReportManager:
    def __init__(self,db):
        self.db = db
        # print(today)
    def total_account(self):
        cursor = self.db.connection.cursor()
        cursor.execute("SELECT COUNT(*) FROM accounts")
        count =  cursor.fetchone()
        print(f"Total Account:{count[0]}")
    
    def total_bank_balance(self):
        cursor = self.db.connection.cursor()
        cursor.execute("SELECT SUM(balance) FROM accounts")
        count =  cursor.fetchone()
        print(f"Total bank balance:{count[0]}")
    def highest_balance(self):
        cursor = self.db.connection.cursor()
        cursor.execute("SELECT MAX(balance) FROM accounts")
        count =  cursor.fetchone()
        print(f"Highest balance:{count[0]}")
    def lowest_balance(self):
        cursor = self.db.connection.cursor()
        cursor.execute("SELECT MIN(balance) FROM accounts")
        count =  cursor.fetchone()
        print(f"lowest balance:{count[0]}")
    def average_balance(self):
        cursor = self.db.connection.cursor()
        cursor.execute("SELECT AVG(balance) FROM accounts")
        avg =  cursor.fetchone()
        print(f"Average Balance:{avg[0]}")
    def total_deposit(self):
        cursor = self.db.connection.cursor()
        cursor.execute("SELECT SUM(amount) FROM transactions WHERE transaction_type = 'deposit'")
        count = cursor.fetchone()
        print(f"Total Deposit:{count[0]}")
    def total_withdraw(self):
        cursor = self.db.connection.cursor()
        cursor.execute("SELECT SUM(amount) FROM transactions WHERE transaction_type = 'withdraw'")
        count = cursor.fetchone()
        print(f"Total Withdrawal:{count[0]}")
    def total_transferOut(self):
        cursor = self.db.connection.cursor()
        cursor.execute("SELECT SUM(amount) FROM transactions WHERE transaction_type = 'Transfer Out'")
        count = cursor.fetchone()
        print(f"Total Tansfer Out:{count[0]}")
    def total_transferIn(self):
        cursor = self.db.connection.cursor()
        cursor.execute("SELECT SUM(amount) FROM transactions WHERE transaction_type = 'Transfer In'")
        count = cursor.fetchone()
        print(f"Total Tansfer In:{count[0]}")
    def reports(self,username):
        cursor = self.db.connection.cursor()
        cursor.execute("SELECT username FROM admin")
        user_name = cursor.fetchone()
        
        if username == user_name[0]:
            cursor.execute("SELECT COUNT(*) FROM accounts")
            total_account = cursor.fetchone()[0]
            cursor.execute("SELECT COUNT(*) FROM accounts WHERE date = ?",(today,))
            today_created_account = cursor.fetchone()[0]
            cursor.execute("SELECT COUNT(*) FROM accounts WHERE status = 'unlock' OR status IS NULL")
            total_active = cursor.fetchone()[0]
            cursor.execute("SELECT COUNT(*) FROM accounts WHERE status='lock'")
            total_deactive = cursor.fetchone()[0]
            cursor.execute("SELECT COUNT(*) FROM transactions ")
            total_transaction = cursor.fetchone()[0]
            cursor.execute("SELECT COUNT(*) FROM transactions WHERE date = ?",(today,))
            today_created_transaction = cursor.fetchone()[0]
            return {
                "success": True,

                "accounts": {
                    "total": total_account,
                    "today": today_created_account,
                    "active": total_active,
                    "locked": total_deactive,
                },

                "transactions": {
                    "total": total_transaction,
                    "today": today_created_transaction,
                },
            }
        
    # def view_all_accounts(self):
    #     cursor.execute("SELECT * from accounts")
    #     rows = cursor.fetchall()
    #     for account in rows:
    #         print(f"Account No.:{account[0]}\nName:{account[1]}\nBalance:{account[3]}")
    #         print("===================++===================")
        
        