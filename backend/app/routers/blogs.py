from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from .. import models, schemas
from ..auth import get_current_admin

router = APIRouter()


@router.get("/", response_model=List[schemas.BlogOut])
def list_blogs(db: Session = Depends(get_db)):
    return db.query(models.Blog).order_by(models.Blog.created_at.desc()).all()


@router.post("/", response_model=schemas.BlogOut, dependencies=[Depends(get_current_admin)])
def create_blog(payload: schemas.BlogCreate, db: Session = Depends(get_db)):
    blog = models.Blog(title=payload.title, content=payload.content)
    db.add(blog)
    db.commit()
    db.refresh(blog)
    return blog


@router.get("/{blog_id}", response_model=schemas.BlogDetailOut)
def get_blog(blog_id: int, db: Session = Depends(get_db)):
    blog = db.query(models.Blog).filter(models.Blog.id == blog_id).first()
    if not blog:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Not found")
    return blog


@router.put("/{blog_id}", response_model=schemas.BlogOut, dependencies=[Depends(get_current_admin)])
def update_blog(blog_id: int, payload: schemas.BlogUpdate, db: Session = Depends(get_db)):
    blog = db.query(models.Blog).filter(models.Blog.id == blog_id).first()
    if not blog:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Not found")
    if payload.title is not None:
        blog.title = payload.title
    if payload.content is not None:
        blog.content = payload.content
    db.commit()
    db.refresh(blog)
    return blog


@router.delete("/{blog_id}", status_code=204, dependencies=[Depends(get_current_admin)])
def delete_blog(blog_id: int, db: Session = Depends(get_db)):
    blog = db.query(models.Blog).filter(models.Blog.id == blog_id).first()
    if not blog:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Not found")
    db.delete(blog)
    db.commit()
    return None
