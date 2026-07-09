from accounts import AccountManager
from transactions import TransactionManager
from authenticator import AuthenticationManager
from admin import AdminManager
from database import Database
from reports import ReportManager
from export import ExportFile
db = Database()
db.create_table()

authenticator = AuthenticationManager(db)
account = AccountManager(db,authenticator)
transaction = TransactionManager(db,authenticator)
admin = AdminManager(db,authenticator)
report = ReportManager(db)
export = ExportFile(db)

def print_():
    print("================++================")

while True:
    print("1.Customer Login\n2.Admin Login\n3.Exit")
    choice = input("enter your choice:")
    if choice == "1":
        print_()
        try:
            account_no = int(input("Account No.:"))
        except ValueError:
            print("Invalid")
        pin = input("PIN:")
        
        if authenticator.customer_login(account_no,pin):
            while True:
                print_()
                print("1.Deposit\n2.Withdraw\n3.Transfer\n4.Check Balance\n5.Mini Statement\n6.Full Statement\n7.Change PIN\n8.Logout")
                print_()
                choice2 = input("Enter choice:")
                if choice2 == "1":
                    print_()    
                    transaction.deposit(account_no)
                    print_()
                elif choice2 == "2":
                    print_()
                    transaction.withdraw(account_no)
                    print_()
                elif choice2 == "3":
                    print_()
                    transaction.transfer(account_no)
                    print_()
                elif choice2 == "4":
                    print_()
                    transaction.check_balance(account_no)
                    print_()
                elif choice2 == "5":
                    print_()
                    transaction.mini_statement(account_no)
                    print_()
                elif choice2 == "6":
                    print_()
                    transaction.full_trans_history(account_no)

                elif choice2 == "7":
                    print_()
                    authenticator.change_pin(account_no)
                    print_()
                elif choice2 == "8":
                    break
                else:
                    print("Invalid choice")
                
            
    elif choice == "2":
        username = input("Enter admin username:")
        password = input("Enter password:")
        if admin.admin_login(username,password):
            while True:
                print_()
                print("1.Customer Management\n2.Reports\n3.Exports\n4.Security\n5.Logout")
                print_()
                choice2 = input("Enter your choice:")
                if choice2 == "1":
                    print_()    
                    print("1.Create Account\n2.Search Account\n3.Update Account\n4.Delete Account\n5.View All account\n6.Back")
                    print_()    
                    choice3 = input("Enter choice")
                    
                    if choice3 == "1":
                        print_()
                        account.create_account()
                        print_()
                    elif choice3 == "2":
                        print_()
                        account.search_account()
                        print_()
                            
                    elif choice3 == "3":
                        print_()
                        account.update_details()
                        print_() 
                    elif choice3 == "4":
                        print_() 
                        account.delete_account()
                        print_() 
                    elif choice3 == "5":
                        print_() 
                        account.view_all_account()
                        print_()  
                    elif choice3 == "6":
                        continue
                    else:
                        print("Invalid")
                elif choice2 == "2":
                    print("1.Total Accounts\n2.Total bank balance\n3.Highest balance\n4.Lowest balance\n5.Average Balance\6.Total deposit\n7.Total Withdraw\n8.Total TransferOut\n9.Total Transfer In\n10.back")
                    choice3 =input("Enter your choice:")
                    if choice3 == 1:
                        print_()  
                        report.total_account        
                        print_()  
                    if choice3 == 2:
                        print_()  
                        report.total_bank_balance        
                        print_()  
                    if choice3 == 3:
                        print_()  
                        report.highest_balance()        
                        print_()  
                    if choice3 == 4:
                        print_()  
                        report.lowest_balance()        
                        print_()  
                    if choice3 == 5:
                        print_()  
                        report.average_balance()        
                        print_()  
                    if choice3 == 6:
                        print_()  
                        report.total_deposit()        
                        print_()  
                    if choice3 == 7:
                        print_()  
                        report.total_withdraw()        
                        print_()  
                    if choice3 == 8:
                        print_()  
                        report.total_transferOut()        
                        print_()  
                    if choice3 == 9:
                        print_()  
                        report.total_transferIn()        
                        print_()  
                    if choice3 == 10:
                        continue
                    
                elif choice2 == "3":
                    print("1.Bank export\n2.Bank transaction export")
                    choice3 = input("Enter choice:")
                    if choice3 =="1":
                        print_()
                        export.export_bank_account()
                        print_()
                    if choice3 =="2":
                        print_()
                        export.export_bank_transaction()
                        print_()
                elif choice2 =="4":
                    print("1.Unlock Account\n2.Reset Customer pin\n3.View locked account\n4.Back")
                    choice3 = input("Enter choice:")
                    if choice3 == "1":
                        print_()
                        admin.unlock_account()
                        print_()
                    elif choice3 == "2":
                        print_()
                        admin.reset_pin()
                        print_()
                    elif choice3 == "3":
                        print_()
                        admin.view_locked_account()
                        print_()
                    elif choice3 == "4":
                        continue
                elif choice2 == "5":
                    print("Logging Out")
                    break
                else:
                    print_()
                    print("username or password incorrect")
                    print_()
            
    elif choice == "3":
        print("-"*30)
        print("Closing bank Application")
        print("-"*30)
        break
    else:
        print("invalid choice")