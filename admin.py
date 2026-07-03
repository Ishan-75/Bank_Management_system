class AdminManager:
    def __init__(self,db,authenticator):
        self.db = db
        self.authenticator = authenticator
        
    def admin_login(self):
        username = "admin@123"
        password = "123456"
        user_name = input("Enter username:")
        pass_word = (input("Enter admin password:"))
        if user_name == username and password == pass_word:
            return True
        else:
            return False