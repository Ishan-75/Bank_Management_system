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
        account_no = int(input("Accoun No.:"))
        pin = input("PIN:")
        if authenticator.customer_login(account_no,pin):
        
            print_()
            print("1.Deposit\n2.Withdraw\n3.Transfer\n4.Check Balance\n5.Mini Statement\n6.Full Statement\n7.Change PIN\n8.Logout")
            print_()
            choice2 = input("Enter choice:")
            if choice2 == "1":
                print_()    
                transaction.deposit()
                print_()
            elif choice2 == "2":
                print_()
                transaction.Withdraw()
                print_()
            elif choice2 == "3":
                print_()
                transaction.transfer()
                print_()
            elif choice2 == "4":
                print_()
                transaction.check_balance()
                print_()
            elif choice2 == "5":
                print_()
                transaction.mini_statement()
                print_()
            elif choice2 == "6":
                print_()
                transaction.full_trans_history()

            elif choice == "7":
                print_()
                authenticator.change_pin()
                print_()
            elif choice2 == "8":
                continue
            else:
                print("Invalid choice")
            
            
    elif choice == "2":
        print_()
        print("1.Deposit\n2.Withdraw\n3.Bank Transfer\n4.Check Balance\n5.mini statement\n6.Full Transaction History\n7.Back")
        print_()
        choice2 = input("Enter your choice:")
        if choice2 == "1":
            print_()
            transaction.deposit()
            print_()
        elif choice2 == "2":
            print_()
            transaction.withdraw()
            print_()
                
        elif choice2 == "3":
            print_()
            transaction.transfer()
            print_() 
        elif choice2 == "4":
            print_() 
            transaction.check_balance()
            print_() 
        elif choice2 == "5":
            print_() 
            transaction.mini_statement()
            print_()  
        elif choice2 == "6":
            print_() 
            transaction.full_trans_history()
            print_()  
        elif choice2 == "7":
            continue
        print_()
        
        
    elif choice == "3":
        print_()
        print("""1.Total accounts\n2.Total bank balance\n3.Highest Balance\n4.Lowest Balance\n5.Average Balance\n6.Total Deposit\n7.Total withdrawals\n8.Total Transfer Out\n9.Total TransferIN\n10.View All Accounts\n11.Back""")
        print_()
        choice2 = input("Enter your choice:")
        
        if choice2 == "1":
            print_()
            report.total_account()
            print_()
        elif choice2 == "2":
            print_()
            report.total_bank_balance()
            print_()
        elif choice2 == "3":
            print_()
            report.highest_balance()
            print_()
        elif choice2 == "4":
            print_()
            report.lowest_balance()
            print_()
        elif choice2 == "5":
            print_()
            report.average_balance()
            print_()
        elif choice2 == "6":
            print_()
            report.total_deposit()
            print_()
        elif choice2 == "7":
            print_()
            report.total_withdraw()
            print_()
        elif choice2 == "8":
            print_()
            report.total_transferOut()
            print_()
        elif choice2 == "9":
            print_()
            report.total_transferIn()
            print_()
        elif choice2 == "10":
            print_()
            report.view_all_accounts()
            print_()
        
            
    elif choice == "4":
        print_()
        print("1.Export bank Account\n2.Export Transaction statement\n3.Back")
        print_()
        choice2 = input("Enter your choice:")
        if choice2 == "1":
            print_()
            export.export_bank_account()
            print_()
        elif choice2 == "2":
            print_()
            export.export_bank_transaction()
            print_()
    elif choice == "5":
        break
    else:
        print("invalid choice")