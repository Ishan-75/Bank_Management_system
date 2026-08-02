from pydantic import BaseModel

class CreateAccountRequest(BaseModel):
    account_no:int
    name:str
    pin:str
    balance:float
    
class CustomerLoginRequest(BaseModel):
    account_no:int
    pin:str
    
class AdminLoginRequest(BaseModel):
    username:str
    password:str
    
class ChangePinRequest(BaseModel):
    old_pin:str
    new_pin:str
    confirm_pin:str
    
class DepositRequest(BaseModel):
    amount:float
    
class WithdrawRequest(BaseModel):
    amount:float
    
class TransferRequest(BaseModel):
    receiver:int
    amount:float
    
class UpdateAccountRequest(BaseModel):
    new_name:str
class UnlockAccountRequest(BaseModel):
    account_no:int
    
class DeleteAccountRequest(BaseModel):
    pin:str
    