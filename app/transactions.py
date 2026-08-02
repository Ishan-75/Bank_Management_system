class TransactionManager:
    def __init__(self, db, authenticator):
        self.db = db
        self.authenticator = authenticator

    def deposit(self, account_no, amount):
        cursor = self.db.connection.cursor()

        row = self.authenticator.account_validation(account_no)
        if row is None:
            return {
                "success": False,
                "message": "Account not found"
            }

        if amount <= 0:
            return {
                "success": False,
                "message": "Give valid amount"
            }

        cursor.execute(
            "UPDATE accounts SET balance = balance + ? WHERE account_no = ?",
            (amount, account_no)
        )

        cursor.execute(
            """
            INSERT INTO transactions(account_no, transaction_type, amount)
            VALUES (?, ?, ?)
            """,
            (account_no, "deposit", amount)
        )

        self.db.connection.commit()

        return {
            "success": True,
            "message": "Deposit successful"
        }

    def withdraw(self, account_no, amount):
        cursor = self.db.connection.cursor()

        row = self.authenticator.account_validation(account_no)

        if row is None:
            return {
                "success": False,
                "message": "Account not found"
            }

        if amount <= 0:
            return {
                "success": False,
                "message": "Give valid amount"
            }

        if row[3] < amount:
            return {
                "success": False,
                "message": "Insufficient balance"
            }

        cursor.execute(
            "UPDATE accounts SET balance = balance - ? WHERE account_no = ?",
            (amount, account_no)
        )

        cursor.execute(
            """
            INSERT INTO transactions(account_no, transaction_type, amount)
            VALUES (?, ?, ?)
            """,
            (account_no, "withdraw", amount)
        )

        self.db.connection.commit()

        return {
            "success": True,
            "message": "Withdrawal successful"
        }

    def transfer(self, sender, receiver, amount):
        cursor = self.db.connection.cursor()

        sender_data = self.authenticator.account_validation(sender)
        receiver_data = self.authenticator.account_validation(receiver)

        if sender_data is None:
            return {
                "success": False,
                "message": "Sender account not found"
            }

        if receiver_data is None:
            return {
                "success": False,
                "message": "Receiver account not found"
            }

        if sender == receiver:
            return {
                "success": False,
                "message": "Cannot transfer to same account"
            }

        if amount <= 0:
            return {
                "success": False,
                "message": "Give valid amount"
            }

        if sender_data[3] < amount:
            return {
                "success": False,
                "message": "Insufficient balance"
            }

        try:
            cursor.execute(
                "UPDATE accounts SET balance = balance - ? WHERE account_no = ?",
                (amount, sender)
            )

            cursor.execute(
                "UPDATE accounts SET balance = balance + ? WHERE account_no = ?",
                (amount, receiver)
            )

            cursor.execute(
                """
                INSERT INTO transactions(account_no, transaction_type, amount)
                VALUES (?, ?, ?)
                """,
                (sender, "Transfer Out", amount)
            )

            cursor.execute(
                """
                INSERT INTO transactions(account_no, transaction_type, amount)
                VALUES (?, ?, ?)
                """,
                (receiver, "Transfer In", amount)
            )

            self.db.connection.commit()

            return {
                "success": True,
                "message": "Transfer successful"
            }

        except Exception:
            self.db.connection.rollback()

            return {
                "success": False,
                "message": "Transfer failed"
            }

    def check_balance(self, account_no):
        row = self.authenticator.account_validation(account_no)

        if row is None:
            return {
                "success": False,
                "message": "Account not found"
            }

        return {
            "success": True,
            "balance": row[3]
        }

    def mini_statement(self, account_no):
        cursor = self.db.connection.cursor()

        row = self.authenticator.account_validation(account_no)

        if row is None:
            return {
                "success": False,
                "message": "Account not found"
            }

        cursor.execute(
            """
            SELECT *
            FROM transactions
            WHERE account_no = ?
            ORDER BY id DESC
            LIMIT 5
            """,
            (account_no,)
        )

        rows = cursor.fetchall()

        transactions = []

        for id, account_no, t_type, amount, date, time in rows:
            transactions.append({
                "id": id,
                "account_no": account_no,
                "date": date,
                "time":time,
                "amount": amount,
                "transaction_type": t_type
            })

        return {
            "success": True,
            "transactions": transactions
        }

    def full_trans_history(self, account_no):
        cursor = self.db.connection.cursor()

        row = self.authenticator.account_validation(account_no)

        if row is None:
            return {
                "success": False,
                "message": "Account not found"
            }

        cursor.execute(
            """
            SELECT *
            FROM transactions
            WHERE account_no = ?
            ORDER BY id DESC
            """,
            (account_no,)
        )

        rows = cursor.fetchall()

        history = []

        for id, account_no, t_type, amount, date,time in rows:
            history.append({
                "id": id,
                "account_no": account_no,
                "date": date,
                "time":time,
                "amount": amount,
                "transaction_type": t_type
            })

        return {
            "success": True,
            "history": history
        }
    