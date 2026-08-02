import sqlite3
class AccountManager:
    def __init__(self,db,authenticator):
        self.db = db
        self.authenticator = authenticator
    
    def create_account(self,account_no,name,pin,balance,username):
        cursor = self.db.connection.cursor()
        cursor.execute("SELECT * from admin WHERE username = ?",(username,))
        row = cursor.fetchone()
        if row[1] != username:
            return{
                "success":False,
                "message":"login failed"
            }
        else:     
            hashed_pin = self.authenticator.hash_pin(pin)
            try:
                cursor.execute("INSERT into accounts(account_no,name,pin,balance)VALUES(?,?,?,?)",
                                (account_no,name,hashed_pin,balance)
                                )
            except sqlite3.IntegrityError:
                return{
                    "success":False,
                    "message":"Account already exist"
                }
            self.db.connection.commit()
            return{
                "success":True,
                "message":"Account created successfully"
            }
        
        
    def search_account(self,account_no,username):
        cursor = self.db.connection.cursor()
        cursor.execute("SELECT * from admin WHERE username = ?",(username,))
        row = cursor.fetchone()
        if row[1] != username:
            return{
                "success":False,
                "message":"login failed"
            }
        else:
            row = self.authenticator.account_validation(account_no)
            if row: 
                return{
                    "success":True,
                    "message":"Account found",
                    "account_no":row[0],
                    "name":row[1],
                    "balance":row[3],
                    "status":row[5]
                }
            
    def update_details(self,account_no,new_name,username):
        cursor = self.db.connection.cursor()
        cursor.execute("SELECT * from admin WHERE username = ?",(username,))
        row = cursor.fetchone()
        if row[1] != username:
            return{
                "success":False,
                "message":"login failed"
            }
        else:
            row = self.authenticator.account_validation(account_no)
            if row:
                if row[1] == new_name:
                    return{
                        "success":False,
                        "message":"Same name"
                    }
                cursor.execute("UPDATE accounts SET name = ? WHERE account_no = ?",(new_name,account_no))
                self.db.connection.commit()
                return{
                    "success":True,
                    "message":"Name changed"
                }
    
    def delete_account(self,account_no,pin,username):
        cursor = self.db.connection.cursor()
        cursor.execute("SELECT * from admin WHERE username = ?",(username,))
        row = cursor.fetchone()
        if row[1] != username:
            return{
                "success":False,
                "message":"login failed"
            }
        else:
            row = self.authenticator.account_validation(account_no)
            if row:
                hashed_pin = self.authenticator.hash_pin(pin)
                if row[2]!= hashed_pin:
                    return{
                        "success":False,
                        "message":"Pin incorrect"
                    }
                if row[2] == hashed_pin:
                    cursor.execute("DELETE from accounts WHERE account_no = ?",(account_no,))
                    self.db.connection.commit()
                    return{
                        "success":True,
                        "message":"Account deleted"
                    }
        
        
    
    def view_all_account(self,username):
        cursor = self.db.connection.cursor()
        cursor.execute("SELECT * from admin WHERE username = ?",(username,))
        row = cursor.fetchone()
        if row[1] != username:
            return{
                "success":False,
                "message":"login failed"
            }
        else:
            cursor.execute("SELECT * from accounts ORDER BY account_no DESC LIMIT 5 ")
            rows = cursor.fetchall()
        
            accounts = []
            for account in rows:
                accounts.append({
                    "account_no": account[0],
                    "name": account[1],
                    "balance": account[3],
                    "status":account[5],
                    "created":account[6],
                    "time":account[7]
                })
            return {
            "success": True,
            "accounts": accounts
        }

            