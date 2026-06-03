from fastapi import APIRouter,HTTPException
from models.user_model import SignupModel,LoginModel
from database import users
from utils.auth_utils import (
    hash_password,
    verify_password,
    create_access_token
)

router=APIRouter()


@router.post("/signup")
async def signup(user:SignupModel):

    existing_user=await users.find_one({
        "email":user.email
    })

    if existing_user:

        raise HTTPException(
            status_code=400,
            detail="User already exists"
        )

    user_data=user.dict()

    user_data["password"]=hash_password(
        user.password
    )

    await users.insert_one(
        user_data
    )

    return{
        "message":"Signup Successful"
    }


@router.post("/login")
async def login(user:LoginModel):

    existing_user=await users.find_one({

        "email":user.email

    })

    if not existing_user:

        raise HTTPException(
            status_code=404,
            detail="Signup first"
        )

    if not verify_password(
        user.password,
        existing_user["password"]
    ):

        raise HTTPException(
            status_code=401,
            detail="Wrong Password"
        )

    token=create_access_token({

        "id":str(
            existing_user["_id"]
        )

    })

    return{

        "token":token,
        "name":existing_user["username"]

    }