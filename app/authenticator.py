import hashlib
class AuthenticationManager:
    def __init__(self,db):
        self.db = db
    def account_validation(self,account_no):
        cursor = self.db.connection.cursor()
        cursor.execute("SELECT * FROM accounts WHERE account_no = ?",(account_no,))
        row = cursor.fetchone()
        if row is None:
            return None
        else:
            return row
        
    def authenticate(self,account_no):
        cursor = self.db.connection.cursor()
        self.count = 0
        try:
            pin = input("Enter your PIN:")
        except ValueError:
            print("Invalid")
            return False
        hashed_pin = self.hash_pin  (pin)
        cursor.execute("SELECT pin FROM accounts WHERE account_no = ?",(account_no,))
        row = cursor.fetchone()
        if row is None:
            print("Account not found")
            return False
        
        cursor.execute("SELECT pin_attempt FROM accounts WHERE account_no = ?",(account_no,))
        attempt = cursor.fetchone()
        if attempt[0]>=3:
            cursor.execute("UPDATE accounts SET status = ? WHERE account_no = ?",("lock",account_no))
            self.db.connection.commit()
            print("Account locked due to many attempt")
            return False
        
        if row[0] == hashed_pin:
            cursor.execute("UPDATE accounts SET pin_attempt = ? WHERE account_no = ?",(0,account_no,))
            self.db.connection.commit()
            return True
        
        else:
            print("Incorrect PIN")
            cursor.execute("UPDATE accounts SET pin_attempt = pin_attempt + 1 WHERE account_no = ?",(account_no,))
            self.db.connection.commit()
            return False
        
    def change_pin(self,account_no,old_pin,new_pin,confirm_pin):
        cursor = self.db.connection.cursor()
    
        if self.account_validation(account_no):   
            hashed_old_pin = self.hash_pin(old_pin)
            cursor.execute("SELECT pin FROM accounts WHERE account_no = ?",(account_no,))
            row = cursor.fetchone()
            if row[0] == hashed_old_pin:
                if confirm_pin != new_pin:
                    return{
                        "success":False,
                        "message":"Please enter same as new pin"
                    }
                    
                hashed_new_pin = self.hash_pin(new_pin)
                if hashed_old_pin == hashed_new_pin:
                    return{
                        "success":False,
                        "message":"Password should be new"
                    }
                else:
                    cursor.execute("UPDATE accounts SET pin = ? WHERE account_no = ?",(hashed_new_pin,account_no))
                    self.db.connection.commit()
                    return{
                        "success":True,
                        "message":"Pin changed successfully"
                    }
            else:
                return{
                    "success":False,
                    "message":"Incorrect Password"
                }
                
                
    def hash_pin    (self,pin):
        hashed_pin = hashlib.sha256(pin.encode()).hexdigest()
        return hashed_pin
    
    
    def customer_login(self,account_no,pin):
        cursor = self.db.connection.cursor()
        cursor.execute("SELECT * FROM accounts WHERE account_no = ?",(account_no,))
        row = cursor.fetchone()
        if row is None:
            return {
                "success": False,
                "message": "Account not found"
            }
        if row[4]>=3:
            cursor.execute("UPDATE accounts SET status = ? WHERE account_no = ?",("lock",account_no))
            self.db.connection.commit()
            return{
                "success":False,
                "message":"Account locked due to many attempt"}
        elif row[5]=="lock":
            return{
                "success":False,
                "message":"Locked account"
            }
        else:
            if row:
                hashed_pin = self.hash_pin(pin)
                if row[2] == hashed_pin:
                    cursor.execute("UPDATE accounts SET pin_attempt = ? WHERE account_no = ?",(0,account_no,))
                    self.db.connection.commit()
                    return{ 
                        "success":True,
                        "message":"Customer login successful"}
                    # 0
                else:
                    cursor.execute("UPDATE accounts SET pin_attempt = pin_attempt + 1 WHERE account_no = ?",(account_no,))
                    self.db.connection.commit()
                    return {
                            "success":False,
                            "message":"Pin or account no is incorect"}
        # else:
        #     return{
        #         "success":False,
        #         "message":"Pin or account no is incorect"
            
    def get_profile(self,account_no):
        cursor = self.db.connection.cursor()
        cursor.execute("SELECT * FROM accounts WHERE account_no = ?",(account_no,))
        row = cursor.fetchone()
        
        return{
            "account_no":row[0],
            "name":row[1],
            "balance":row[3]
        }