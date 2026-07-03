class TransactionManager:
    def __init__(self,db,authenticator):
        self.db = db
        self.authenticator = authenticator
        
    def deposit(self):
        try:
            account_no = int(input("Enter your ACC. No.:"))
        except ValueError:
            print("Invalid")
            return
        row = self.authenticator.account_validation(account_no)
        if row:
            if not self.authenticator.authenticate(account_no):
                return
            # self.db.cursor.execute("SELECT * from accounts where account_no = ?",(account_no,)) 
            # row = self.db.cursor.fetchone()
            if row is None:
                print("Account not Found")
                return 
            try:
                amount = float(input("Enter amount:"))
            except ValueError:
                print("invalid")
                return False
            if amount>0:
                self.db.cursor.execute("UPDATE accounts SET balance = balance + ? WHERE account_no = ?",
                                    (amount,account_no)
                                    )
                self.db.cursor.execute("""
                    INSERT into transactions(account_no,transaction_type,amount)VALUES(?,?,?)""",
                    (account_no,"deposit",amount)
                    )
                self.db.connection.commit()
                print("Deposit successfull")
            else:
                print("give valid amount")
                return False
        
        
    def withdraw(self):
        try:
            account_no = int(input("Enter your ACC. No.:"))
        except ValueError:
            print("Invalid")
            return
        row =self.authenticator.account_validation(account_no)
        if row :
            if not self.authenticator.authenticate(account_no):
                return
            try:
                amount = float(input("Enter amount:"))
            except ValueError:
                print("Invalid")
                return False
            
            # self.db.cursor.execute("SELECT balance FROM accounts WHERE account_no = ?",
            #                     (account_no,))
            # row = self.db.cursor.fetchone()
            if row is None:
                print("Account not found")
            
            elif row[3] >= amount:
                if amount>0:
                    self.db.cursor.execute("UPDATE accounts SET balance = balance - ? WHERE account_no = ?",(amount,account_no))
                    self.db.cursor.execute("""
                    INSERT into transactions(account_no,transaction_type,amount)VALUES(?,?,?)""",
                    (account_no,"withdraw",amount)
                    )
                    self.db.connection.commit()
                    print("Withdrawal successfull")
                else:
                    print("give valid amount")
            else:
                print("Insufficient balance")
                
            
    def transfer(self):
        try:
            sender = int(input("Enter acc. no of sender:"))
        except ValueError:
            print("Invalid")
            return
        sender_data =  self.authenticator.account_validation(sender)
        if sender_data:
            if not self.authenticator.authenticate(sender):
                return
            try:
                receiver = int(input("Enter acc. no of receiver:"))
            except ValueError:
                print("Invalid")
                return
            receiver_data = self.authenticator.account_validation(receiver)
            if receiver_data:
                if sender == receiver:
                    print("cannot transfer to same account")
                    return False
                try:
                    amount = float(input("Enter amount:"))
                except ValueError:
                    print("Invalid")
                
                if sender_data is None:
                    print("sender's account not found")
                    return
                
                if receiver_data is None:
                    print("Receiver's account not found")
                    return
                    
                if sender_data[3] < amount:
                    print("Insufficient balance")
                    return
                self.db.cursor.execute("UPDATE accounts SET balance = balance - ? WHERE account_no = ?",(amount,sender))
                self.db.cursor.execute("UPDATE accounts SET balance = balance + ? WHERE account_no = ?",(amount,receiver))
                try:
                    self.db.connection.commit()
                except:
                    self.db.connection.rollback()
                
                self.db.cursor.execute("INSERT into transactions(account_no,transaction_type,amount)VALUES(?,?,?)",(sender,"Transfer Out",amount))
                self.db.cursor.execute("INSERT into transactions(account_no,transaction_type,amount)VALUES(?,?,?)",(receiver,"Transfer In",amount))
                try:
                    self.db.connection.commit()
                except:
                    self.db.connection.rollback()
                print("Bank Transaction succesfull")
    
    
    def check_balance(self):
        try:
            account_no = int(input("Enter your ACC. No.:"))
        except ValueError:
            print("Invalid")
            return
        row = self.authenticator.account_validation(account_no)
        if row:
            if not self.authenticator.authenticate(account_no):
                return
            print(f"Balance:{row[3]}")
        
    
    def mini_statement(self):
        try:
            account_no = int(input("Enter your ACC. No.:"))
        except ValueError:
            print("Invalid")
            return
        row =  self.authenticator.account_validation(account_no)
        if row:
            if not self.authenticator.authenticate(account_no):
                return
            self.db.cursor.execute("SELECT * FROM transactions WHERE account_no = ? ORDER BY id DESC LIMIT 5",(account_no,) )
            rows = self.db.cursor.fetchall()
            print("Mini Statement")
            for id,account_no,t_type, amount, date in rows:
                print(f"{date} | {amount} | {t_type}")
        
    def full_trans_history(self):
        try:
            account_no = int(input("Enter your ACC. No.:"))
        except ValueError:
            print("Invalid")
            return
        row = self.authenticator.account_validation(account_no)
        if row:
            if not self.authenticator.authenticate(account_no):
                return
            self.db.cursor.execute("SELECT * FROM transactions WHERE account_no = ? ORDER BY id DESC",(account_no,) )
            rows = self.db.cursor.fetchall()
            print("Mini Statement")
            for id,account_no,t_type, amount, date in rows:
                print(f"{date} | {amount} | {t_type}")
            