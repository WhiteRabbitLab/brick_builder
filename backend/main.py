"""
FastAPI backend for Lego-style brick builder application.
Handles storage and retrieval of user creations.
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import json
from datetime import datetime

from database import engine, SessionLocal, Base, Creation

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Lego Builder API")

# Configure CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite dev server default port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Pydantic models for request/response
class BrickData(BaseModel):
    """Individual brick in a creation"""
    id: str
    type: str
    position: List[float]
    rotation: List[float]
    color: str


class CreationCreate(BaseModel):
    """Model for creating a new creation"""
    name: str
    bricks: List[BrickData]


class CreationResponse(BaseModel):
    """Model for returning creation data"""
    id: int
    name: str
    bricks: List[BrickData]
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True


@app.get("/")
async def root():
    """Health check endpoint"""
    return {"status": "ok", "message": "Lego Builder API"}


@app.post("/api/creations", response_model=CreationResponse)
async def create_creation(creation: CreationCreate):
    """
    Save a new Lego creation to the database.

    Args:
        creation: The creation data including name and brick configuration

    Returns:
        The saved creation with ID and timestamps
    """
    db = SessionLocal()
    try:
        # Convert bricks to JSON string for storage
        bricks_json = json.dumps([brick.model_dump() for brick in creation.bricks])

        db_creation = Creation(
            name=creation.name,
            bricks_data=bricks_json
        )
        db.add(db_creation)
        db.commit()
        db.refresh(db_creation)

        # Parse bricks back to list for response
        bricks_list = json.loads(db_creation.bricks_data)

        return CreationResponse(
            id=db_creation.id,
            name=db_creation.name,
            bricks=[BrickData(**brick) for brick in bricks_list],
            created_at=db_creation.created_at,
            updated_at=db_creation.updated_at
        )
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        db.close()


@app.get("/api/creations", response_model=List[CreationResponse])
async def get_all_creations():
    """
    Retrieve all saved creations.

    Returns:
        List of all creations with their data
    """
    db = SessionLocal()
    try:
        creations = db.query(Creation).order_by(Creation.updated_at.desc()).all()

        result = []
        for creation in creations:
            bricks_list = json.loads(creation.bricks_data)
            result.append(CreationResponse(
                id=creation.id,
                name=creation.name,
                bricks=[BrickData(**brick) for brick in bricks_list],
                created_at=creation.created_at,
                updated_at=creation.updated_at
            ))

        return result
    finally:
        db.close()


@app.get("/api/creations/{creation_id}", response_model=CreationResponse)
async def get_creation(creation_id: int):
    """
    Retrieve a specific creation by ID.

    Args:
        creation_id: The ID of the creation to retrieve

    Returns:
        The requested creation data
    """
    db = SessionLocal()
    try:
        creation = db.query(Creation).filter(Creation.id == creation_id).first()

        if not creation:
            raise HTTPException(status_code=404, detail="Creation not found")

        bricks_list = json.loads(creation.bricks_data)

        return CreationResponse(
            id=creation.id,
            name=creation.name,
            bricks=[BrickData(**brick) for brick in bricks_list],
            created_at=creation.created_at,
            updated_at=creation.updated_at
        )
    finally:
        db.close()


@app.put("/api/creations/{creation_id}", response_model=CreationResponse)
async def update_creation(creation_id: int, creation: CreationCreate):
    """
    Update an existing creation.

    Args:
        creation_id: The ID of the creation to update
        creation: The updated creation data

    Returns:
        The updated creation
    """
    db = SessionLocal()
    try:
        db_creation = db.query(Creation).filter(Creation.id == creation_id).first()

        if not db_creation:
            raise HTTPException(status_code=404, detail="Creation not found")

        # Update fields
        db_creation.name = creation.name
        db_creation.bricks_data = json.dumps([brick.model_dump() for brick in creation.bricks])
        db_creation.updated_at = datetime.utcnow()

        db.commit()
        db.refresh(db_creation)

        bricks_list = json.loads(db_creation.bricks_data)

        return CreationResponse(
            id=db_creation.id,
            name=db_creation.name,
            bricks=[BrickData(**brick) for brick in bricks_list],
            created_at=db_creation.created_at,
            updated_at=db_creation.updated_at
        )
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        db.close()


@app.delete("/api/creations/{creation_id}")
async def delete_creation(creation_id: int):
    """
    Delete a creation.

    Args:
        creation_id: The ID of the creation to delete

    Returns:
        Success message
    """
    db = SessionLocal()
    try:
        creation = db.query(Creation).filter(Creation.id == creation_id).first()

        if not creation:
            raise HTTPException(status_code=404, detail="Creation not found")

        db.delete(creation)
        db.commit()

        return {"message": "Creation deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        db.close()


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
