from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from .. import models, schemas

router = APIRouter()


@router.get("/{blog_id}/comments", response_model=List[schemas.CommentOut])
def list_comments(blog_id: int, db: Session = Depends(get_db)):
    blog = db.query(models.Blog).filter(models.Blog.id == blog_id).first()
    if not blog:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Blog not found")
    return (
        db.query(models.Comment)
        .filter(models.Comment.blog_id == blog_id)
        .order_by(models.Comment.created_at.desc())
        .all()
    )


@router.post("/{blog_id}/comments", response_model=schemas.CommentOut)
def create_comment(blog_id: int, payload: schemas.CommentCreate, db: Session = Depends(get_db)):
    blog = db.query(models.Blog).filter(models.Blog.id == blog_id).first()
    if not blog:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Blog not found")
    comment = models.Comment(
        blog_id=blog_id, author_name=payload.author_name, content=payload.content
    )
    db.add(comment)
    db.commit()
    db.refresh(comment)
    return comment
