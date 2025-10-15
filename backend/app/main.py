from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import Base, engine
from .routers import blogs, comments, wishlist, auth as auth_router
from .routers import comments_global


def create_tables() -> None:
    Base.metadata.create_all(bind=engine)


app = FastAPI(title="Blog & Wishlist API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup() -> None:
    create_tables()


@app.get("/")
def read_root():
    return {"status": "ok"}


app.include_router(auth_router.router, prefix="/auth", tags=["auth"])
app.include_router(blogs.router, prefix="/blogs", tags=["blogs"])
app.include_router(comments.router, prefix="/blogs", tags=["comments"])
app.include_router(wishlist.router, prefix="/wishlist", tags=["wishlist"]) 
app.include_router(comments_global.router, tags=["comments"])
