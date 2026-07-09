    # username = "admin@123"
    # password = "123456"
class AdminManager:
    def __init__(self,db,authenticator):
        self.db = db
        self.authenticator = authenticator
        
    def admin_login(self,username,password):
        cursor = self.db.connection.cursor()
        cursor.execute("SELECT * FROM admin ")
        row = cursor.fetchone()
        if username == row[1] and password == row[2]:
            return{
                "success":True,
                "message":"Admin login success"}
        else:
            return{
                "success":False,
                "message":"Admin login Failed"
            }
    def unlock_account(self,password):
        cursor = self.db.connection.cursor()
        admin_password = input("Enter admin password:")
        if admin_password == password:
            customer_acc_no = input("Enter customer account no:")
            row = self.authenticator.account_validation(customer_acc_no)
            if row:
                if row[5] == "lock":
                    cursor.execute("UPDATE accounts SET status = ? WHERE account_no = ?",("unlock",customer_acc_no))
                    cursor.execute("UPDATE accounts SET pin_attempt = ? WHERE account_no = ?",(0,customer_acc_no))
                    self.db.connection.commit()
                    print("Account unlocked successfully")
                else:
                    print("Account is not locked")
        else:
            print("wrong admin password")
            return
    def reset_pin(self,password):
        cursor = self.db.connection.cursor()
        admin_password = input("Enter admin password:")
        if admin_password == password:
            customer_acc_no = input("Enter customer account no:")
            row = self.authenticator.account_validation(customer_acc_no)
            if row:
                new_pin = input("Enter New pin:")
                hashed_new_pin = self.authenticator.hash_pin(new_pin)
                if row[2] == hashed_new_pin:
                    print("Old pin cannot be new pin")
                    return
                else:
                    confirm_new_pin = input("Confirm new pin:")
                    if confirm_new_pin == new_pin:
                        cursor.execute("UPDATE accounts SET pin = ? WHERE account_no = ?",(hashed_new_pin,customer_acc_no))
                        self.db.connection.commit()
                        print("Pin changed succesfully")
                    else:
                        print("New and confirm pin should be same")
        else:
            print("Admin password wrong")
            return
            
    def view_locked_account(self,password):
        cursor = self.db.connection.cursor()
        admin_password = input("Enter admin password:")
        if admin_password == password:
            cursor.execute("SELECT * FROM accounts WHERE status = ?",("lock,"))
            rows = cursor.fetchone()
            for row in rows:
                print(row)
            
        