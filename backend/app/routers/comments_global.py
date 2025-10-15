from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from .. import models, schemas

router = APIRouter()


@router.get("/comments", response_model=List[schemas.CommentOut])
def list_all_comments(db: Session = Depends(get_db)):
    return (
        db.query(models.Comment)
        .order_by(models.Comment.created_at.desc())
        .all()
    )
