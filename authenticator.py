import hashlib
class AuthenticationManager:
    def __init__(self,db):
        self.db = db
    def account_validation(self,account_no):
        self.db.cursor.execute("SELECT * FROM accounts WHERE account_no = ?",(account_no,))
        row = self.db.cursor.fetchone()
        if row is None:
            print("Account not found")
            return None
        else:
            return row
    def authenticate(self,account_no):
        self.count = 0
        try:
            pin = input("Enter your PIN:")
        except ValueError:
            print("Invalid")
            return False
        hashed_pin = self.hash_pin  (pin)
        self.db.cursor.execute("SELECT pin FROM accounts WHERE account_no = ?",(account_no,))
        row = self.db.cursor.fetchone()
        if row is None:
            print("Account not found")
            return False
        
        self.db.cursor.execute("SELECT pin_attempt FROM accounts WHERE account_no = ?",(account_no,))
        attempt = self.db.cursor.fetchone()
        if attempt[0]>=3:
            print("Account locked due to many attempt")
            return False
        
        if row[0] == hashed_pin:
            self.db.cursor.execute("UPDATE accounts SET pin_attempt = 0 WHERE account_no = ?",(account_no,))
            self.db.connection.commit()
            return True
        
        else:
            print("Incorrect PIN")
            self.db.cursor.execute("UPDATE accounts SET pin_attempt = pin_attempt + 1 WHERE account_no = ?",(account_no,))
            self.db.connection.commit()
            return False
        
    def change_pin(self):
        account_no =int(input("Account No:"))
        if self.account_validation(account_no):   
            try: 
                old_pin = input("Enter current pin:")
            except ValueError:
                print("Invalid")
            hashed_old_pin = self.hash_pin  (old_pin)
            self.db.cursor.execute("SELECT pin FROM accounts WHERE account_no = ?",(account_no,))
            row = self.db.cursor.fetchone()
            if row[0] == hashed_old_pin:
                try:
                    new_pin = input("Enter New Pin:")
                except ValueError:
                    print("Invalid")
                try:
                    confirm_pin = input("Confirm new pin:")
                except ValueError:
                    print("Invalid")
                if confirm_pin != new_pin:
                    print("Please enter same as new pin")
                    return
                hashed_new_pin = self.hash_pin  (new_pin)
                if hashed_old_pin == hashed_new_pin:
                    print("Password should be new")
                else:
                    self.db.cursor.execute("UPDATE accounts SET pin = ? WHERE account_no = ?",(hashed_new_pin,account_no))
                    self.db.connection.commit()
                    print("Pin changed successfully")
            else:
                print("Incorrect Password")
    def hash_pin    (self,pin):
        hashed_pin = hashlib.sha256(pin.encode()).hexdigest()
        return hashed_pin
    def customer_login(self,account_no,pin):
        row = self.account_validation(account_no)
        if row:
            print("Pin or account no is incorect")
            hashed_pin = self.hash_pin(pin)
            if row[2] == hashed_pin:
                print("Customer login successful")
                return True
            else:
                print("Pin or account no is incorect")
                return False
        else:
            return