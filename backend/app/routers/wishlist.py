from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from .. import models, schemas
from ..auth import get_current_admin

router = APIRouter()


@router.get("/", response_model=List[schemas.WishlistOut])
def list_items(db: Session = Depends(get_db)):
    return (
        db.query(models.WishlistItem)
        .order_by(models.WishlistItem.created_at.desc())
        .all()
    )


@router.post("/", response_model=schemas.WishlistOut, dependencies=[Depends(get_current_admin)])
def create_item(payload: schemas.WishlistCreate, db: Session = Depends(get_db)):
    item = models.WishlistItem(
        title=payload.title, description=payload.description, url=str(payload.url) if payload.url else None
    )
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


@router.put("/{item_id}", response_model=schemas.WishlistOut, dependencies=[Depends(get_current_admin)])
def update_item(item_id: int, payload: schemas.WishlistUpdate, db: Session = Depends(get_db)):
    item = db.query(models.WishlistItem).filter(models.WishlistItem.id == item_id).first()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Not found")
    if payload.title is not None:
        item.title = payload.title
    if payload.description is not None:
        item.description = payload.description
    if payload.url is not None:
        item.url = str(payload.url)
    db.commit()
    db.refresh(item)
    return item


@router.delete("/{item_id}", status_code=204, dependencies=[Depends(get_current_admin)])
def delete_item(item_id: int, db: Session = Depends(get_db)):
    item = db.query(models.WishlistItem).filter(models.WishlistItem.id == item_id).first()
    if not item:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Not found")
    db.delete(item)
    db.commit()
    return None
