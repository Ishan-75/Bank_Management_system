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
    def unlock_account(self,account_no,username):
        cursor = self.db.connection.cursor()
        cursor.execute("SELECT * FROM admin")
        admin_username = cursor.fetchone()
        if admin_username[1] == username:
            row = self.authenticator.account_validation(account_no)
            if row:
                if row[5] == "lock":
                    cursor.execute("UPDATE accounts SET status = ? WHERE account_no = ?",("unlock",account_no))
                    cursor.execute("UPDATE accounts SET pin_attempt = ? WHERE account_no = ?",(0,account_no))
                    self.db.connection.commit()
                    return{
                        "success":True,
                        "message":"Account unlocked successfully"
                    }
                else:
                    return{
                        "success":False,
                        "message":"Account is not locked"
                    }
        else:
            return{
                "success":False,
                "message":"wrong authentication"
            }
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
            
    def view_locked_account(self,username):
        cursor = self.db.connection.cursor()
        cursor.execute("SELECT username FROM admin")
        user_name = cursor.fetchone()
        if username == user_name[0]:
            status = "lock"
            cursor.execute("SELECT * FROM accounts WHERE status = ?",(status,))
            locked_account = cursor.fetchall()
            lockedAccount = []
            for row in locked_account:
                lockedAccount.append({
                    "account_no": row[0],
                    "name": row[1],
                    "balance": row[3],
                    "status": row[5],
                    "pin_attempt": row[4],
                    "date": row[6],
                })
            return {
                "success": True,
                "lockedAccount": lockedAccount
            }
            
    def recent_trans_history(self,username):
        cursor = self.db.connection.cursor()
        cursor.execute("SELECT username from admin")
        user_name = cursor.fetchone()
        if username == user_name[0]:
                

            cursor.execute(
                """
                SELECT 
                a.account_no,
                a.name,
                t.transaction_type,
                t.id,
                t.amount,
                t.date,
                t.time
                FROM accounts a
                INNER JOIN transactions t
                ON a.account_no = t.account_no
                ORDER BY id DESC
                LIMIT 5;
                """
            )

            trans = cursor.fetchall()

            recent_trans_history = []

            for account_no,name,t_type,id,amount, date,time in trans:
                recent_trans_history.append({
                    "id":id,
                    "account_no": account_no,
                    "date": date,
                    "name":name,
                    "time":time,
                    "amount": amount,
                    "transaction_type": t_type
                })

            return {
                "success": True,
                "recent_trans_history": recent_trans_history
            }

    def all_trans_history(self,username):
        cursor = self.db.connection.cursor()
        cursor.execute("SELECT username FROM admin")
        user_name = cursor.fetchone()
        if username != user_name[0]:
            return {"success": False, "message": "wrong authentication"}

        cursor.execute(
            """
            SELECT a.account_no, a.name, t.transaction_type, t.id,
                   t.amount, t.date, t.time
            FROM accounts a
            INNER JOIN transactions t ON a.account_no = t.account_no
            ORDER BY t.id DESC
            """
        )
        rows = cursor.fetchall()
        history = [{
            "id": row[3],
            "account_no": row[0],
            "name": row[1],
            "transaction_type": row[2],
            "amount": row[4],
            "date": row[5],
            "time": row[6],
        } for row in rows]
        return {"success": True, "transactions": history}
            
        