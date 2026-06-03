from passlib.context import CryptContext
from jose import jwt
from datetime import datetime,timedelta
import os
from dotenv import load_dotenv

load_dotenv()

SECRET_KEY=os.getenv(
    "SECRET_KEY"
)

ALGORITHM="HS256"

pwd=CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)


def hash_password(password):

    return pwd.hash(
        password
    )


def verify_password(
    plain_password,
    hashed_password
):

    return pwd.verify(
        plain_password,
        hashed_password
    )


def create_access_token(data):

    to_encode=data.copy()

    expire=datetime.utcnow()+timedelta(
        days=1
    )

    to_encode.update({
        "exp":expire
    })

    token=jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm=ALGORITHM
    )

    return token