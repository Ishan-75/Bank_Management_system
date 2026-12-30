from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi import Depends
from schema import CreateAccountRequest,CustomerLoginRequest,AdminLoginRequest,ChangePinRequest,DepositRequest,WithdrawRequest,TransferRequest,UpdateAccountRequest,DeleteAccountRequest,UnlockAccountRequest
from database import Database
from authenticator import AuthenticationManager
from accounts import AccountManager
from transactions import TransactionManager
from admin import AdminManager
from reports import ReportManager
from security import create_access_token,verify_access_token,verify_access_token_admin

db = Database()
db.create_table()
authenticator = AuthenticationManager(db)
accounts = AccountManager(db,authenticator)
transaction = TransactionManager(db,authenticator)
admin = AdminManager(db,authenticator)
report = ReportManager(db)

app = FastAPI(title="Banking System")

app.add_middleware(
    CORSMiddleware,
    allow_origins = ["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials = True,
    allow_methods =["*"],
    allow_headers = ["*"],
)
@app.get("/customer/profile")
def get_profile(account_no:int = Depends(verify_access_token)):
    result = authenticator.get_profile(
        account_no
    )
    return result
    
@app.post("/login/customer")
def customer_login(data:CustomerLoginRequest):
    result = authenticator.customer_login(
        data.account_no,
        data.pin
    )
    if result["success"]:
        token = create_access_token({
            "account_no":data.account_no
        })
        return{
            "access_token":token,
            "token_type": "bearer"
        }
    return result
@app.post("/customer/deposit")
def deposit(data:DepositRequest,account_no:int = Depends(verify_access_token)):
    
    result = transaction.deposit(
        account_no,
        data.amount
    )
    return result

@app.post("/customer/withdraw")
def withdraw(data:WithdrawRequest,account_no:int = Depends(verify_access_token)):
    result = transaction.withdraw(
        account_no,
        data.amount
    )
    return result
@app.post("/customer/transfer")
def transfer(data:TransferRequest,account_no:int = Depends(verify_access_token)):
    result = transaction.transfer(
        account_no,
        data.receiver,
        data.amount
    )
    return result
@app.get("/customer/check_balance")
def check_balance(account_no:int = Depends(verify_access_token)):
    result = transaction.check_balance(
        account_no
    )
    return result
@app.get("/customer/mini_statement")
def mini_statement(account_no:int = Depends(verify_access_token)):
    result = transaction.mini_statement(
        account_no
    )
    return result
@app.get("/customer/full_trans_hist")
def full_trans_hist(account_no:int = Depends(verify_access_token)):
    result = transaction.full_trans_history(
        account_no
    )
    return result
    
@app.put("/customer/change-pin")
def change_pin(data:ChangePinRequest,account_no:str = Depends(verify_access_token)):
    result = authenticator.change_pin(
        account_no,
        data.old_pin,
        data.new_pin,
        data.confirm_pin,
          )
    return result
    
    
    
@app.post("/login/admin")
def admin_login(data:AdminLoginRequest):
    result = admin.admin_login(
        data.username,
        data.password
    )
    if result["success"]:
        token = create_access_token({
            "username":data.username})
        return{
            "access_token":token,
            "token_type":"bearer"
        }
    return result

@app.post("/admin/accounts")
def create_account(data:CreateAccountRequest,username:str = Depends(verify_access_token_admin)):
    result = accounts.create_account(
        data.account_no,
        data.name,
        data.pin,
        data.balance,
        username
    )
    return result
@app.get("/admin/accounts/{account_no}")
def search_account(account_no:int,username:str = Depends(verify_access_token_admin)):
    result = accounts.search_account(
        account_no,
        username
    )
    return result
@app.put("/admin/accounts/{account_no}")
def update_account(account_no:int,data:UpdateAccountRequest,username:str = Depends(verify_access_token_admin)):
    result = accounts.update_details(
        account_no,
        data.new_name,
        username
    )
    return result
@app.delete("/admin/accounts/{account_no}")
def delete_account(account_no:int,data:DeleteAccountRequest,username:str = Depends(verify_access_token_admin)):
    result = accounts.delete_account(
        account_no,
        data.pin,
        username
    )
    return result


@app.get("/admin/accounts")
def view_all_accounts(username:str = Depends(verify_access_token_admin)):
    result = accounts.view_all_account(username)
    return result

@app.post("/admin/account_unlock")
def unlock_account(data:UnlockAccountRequest ,username:str =Depends(verify_access_token_admin)):
    result = admin.unlock_account(
        data.account_no,
        username   
    )
    return result
@app.get("/admin/reports")
def view_reports(username:str=Depends(verify_access_token_admin)):
    result = report.reports(username)
    return result

@app.get("/admin/view_all_accounts")
def view_all_accounts(username:str = Depends(verify_access_token_admin)):
    result = accounts.view_all_account(username)
    return result
@app.get("/admin/recent_transactions")
def recent_transactions(username:str = Depends(verify_access_token_admin)):
    result = admin.recent_trans_history(username)
    return result

@app.get("/admin/transactions")
def all_transactions(username:str = Depends(verify_access_token_admin)):
    return admin.all_trans_history(username)
@app.get("/admin/view_locked_account")
def view_locked_account(username:str= Depends(verify_access_token_admin)):
    result = admin.view_locked_account(
        username
                                       )
    return result
