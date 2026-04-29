from fastapi import FastAPI, Form, Depends
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from database import get_db, engine
import models
import auth

# Create DB tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI()

# ✅ CORS (required for React)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React app
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# -----------------------
# LOGIN ROUTE
# -----------------------
@app.post("/api/login")
async def login(
    username: str = Form(...),
    password: str = Form(...),
    db: Session = Depends(get_db)
):
    user = auth.authenticate_user(db, username, password)

    if not user:
        return JSONResponse(
            {"error": "Invalid credentials"},
            status_code=401
        )

    return {
        "message": "Login successful",
        "username": user.username
    }


# -----------------------
# REGISTER ROUTE
# -----------------------
@app.post("/api/register")
async def register(
    username: str = Form(...),
    email: str = Form(...),
    password: str = Form(...),
    db: Session = Depends(get_db)
):
    # Check existing user first
    existing = db.query(models.User).filter(
        (models.User.username == username) |
        (models.User.email == email)
    ).first()

    if existing:
        return JSONResponse(
            {"error": "User already exists"},
            status_code=400
        )

    # Try creating user safely
    try:
        auth.create_user(db, username, email, password)
    except IntegrityError:
        db.rollback()
        return JSONResponse(
            {"error": "User already exists"},
            status_code=400
        )

    return {
        "message": "User created successfully"
    }