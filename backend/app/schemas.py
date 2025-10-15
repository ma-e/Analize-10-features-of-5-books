from pydantic import BaseModel, Field, HttpUrl
from typing import Optional, List
from datetime import datetime


class BlogBase(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    content: str


class BlogCreate(BlogBase):
    pass


class BlogUpdate(BaseModel):
    title: Optional[str] = Field(default=None, min_length=1, max_length=255)
    content: Optional[str] = None


class CommentBase(BaseModel):
    author_name: str = Field(min_length=1, max_length=120)
    content: str


class CommentCreate(CommentBase):
    pass


class WishlistBase(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    description: Optional[str] = None
    url: Optional[HttpUrl] = None


class WishlistCreate(WishlistBase):
    pass


class WishlistUpdate(BaseModel):
    title: Optional[str] = Field(default=None, min_length=1, max_length=255)
    description: Optional[str] = None
    url: Optional[HttpUrl] = None


class CommentOut(CommentBase):
    id: int
    blog_id: int
    created_at: datetime

    model_config = {"from_attributes": True}


class BlogOut(BlogBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class BlogDetailOut(BlogOut):
    comments: List[CommentOut] = []


class WishlistOut(WishlistBase):
    id: int
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class LoginRequest(BaseModel):
    password: str


class TokenResponse(BaseModel):
    token: str
