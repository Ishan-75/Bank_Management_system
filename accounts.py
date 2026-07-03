import sqlite3
class AccountManager:
    def __init__(self,db,authenticator):
        self.db = db
        self.authenticator = authenticator
    
    def create_account(self):
        account_no = int(input("Account NO.:"))
        name = input("Name:")
        pin = input("Enter PIN:")
        hashed_pin = self.authenticator.hash_pin(pin)
        balance = float(input("Opening balance:"))
        try:
            self.db.cursor.execute("INSERT into accounts(account_no,name,pin,balance)VALUES(?,?,?,?)",
                               (account_no,name,hashed_pin,balance)
                               )
        except sqlite3.IntegrityError:
            print("Account already exist")
            return
        self.db.connection.commit()
        print("Account created successfully")
        
    def search_account(self):
        try:
            account_no = int(input("Account No.:"))
        except ValueError:
            print("Invalid")
        row = self.authenticator.account_validator(account_no)
        if row:
            if self.authenticator.account_validation(account_no):  
                print("Account found")
                print("-"*30)
                print(f"Account No.:{row[0]}\nName:{row[1]}\nBalance:{row[3]}")
            
    def update_details(self):
        try:
            account_no = int(input("Account No.:"))
        except ValueError:
            print("Invalid")
        row = self.authenticator.account_validator(account_no)
        if row:
            new_name = input("Enter your name:")
            if row[1] == new_name:
                return
            self.db.cursor.execute("UPDATE accounts SET name = ? WHERE account_no = ?",(new_name,account_no))
            self.db.connection.commit()
            print(f"Name changed from {row[0]} to {new_name}")
    
    def delete_account(self):
        try:
            account_no = int(input("Account No.:"))
        except ValueError:
            print("Invalid")
        row = self.authenticator.account_validation(account_no)
        if row:
            pin = input("Enter your pin:")
            hashed_pin = self.authenticator.hash_pin(pin)
           
            if row[2]!= hashed_pin:
                print("Pin incorrect")
            if row[2] == hashed_pin:
                self.db.cursor.execute("DELETE from accounts WHERE account_no = ?",(account_no,))
                print(f"Account with account no.:{account_no} has been deleted")
                self.db.connection.commit()
    
        
    
    def view_all_account(self):
        self.db.cursor.execute("SELECT * from accounts")
        rows = self.db.cursor.fetchall()
        for account in rows:
            print(f"Account No.:{account[0]}\nName:{account[1]}\nBalance:{account[3]}")
            print("===================++===================")