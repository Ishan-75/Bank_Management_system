from datetime import datetime,timedelta
import jwt
from fastapi import Depends
from fastapi.security import HTTPAuthorizationCredentials,HTTPBearer
from dotenv import load_dotenv
import os

load_dotenv()   
SECRET_KEY = os.getenv("SECRET_KEY")
ALGORITHM = os.getenv("ALGORITHM")
ACCESS_TOKEN_EXPIRY_TIME = int(os.getenv("ACCESS_TOKEN_EXPIRY_TIME"))

security = HTTPBearer()

def create_access_token(data:dict):
    to_encode = data.copy()
    expiry = datetime.now() + timedelta(minutes=ACCESS_TOKEN_EXPIRY_TIME)
    to_encode.update({"exp":expiry})
    token = jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm = ALGORITHM
    )
    return token
   
def verify_access_token(credentials:HTTPAuthorizationCredentials = Depends(security)):
    token = credentials.credentials
    payload = jwt.decode(
        token,
        SECRET_KEY,
        algorithms = [ALGORITHM]
    )
    account_no = payload["account_no"]
    return account_no
def verify_access_token_admin(credentials:HTTPAuthorizationCredentials = Depends(security)):
    token = credentials.credentials
    payload = jwt.decode(
        token,
        SECRET_KEY,
        algorithms = [ALGORITHM]
    )
    username = payload["username"]
    return username