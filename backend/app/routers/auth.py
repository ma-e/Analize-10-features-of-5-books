from fastapi import APIRouter
from ..schemas import LoginRequest, TokenResponse
from ..auth import verify_admin_password, ADMIN_TOKEN

router = APIRouter()


@router.post("/login", response_model=TokenResponse)
def login(payload: LoginRequest):
    token = verify_admin_password(payload.password)
    return TokenResponse(token=token)


@router.get("/me", response_model=TokenResponse)
def me():
    return TokenResponse(token=ADMIN_TOKEN)
