"""
Simplified FastAPI backend for Lego-style brick builder application.
Works with any Python version 3.8+.
Handles storage and retrieval of user creations using JSON.
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Dict, Any
import json
from datetime import datetime
import os

app = FastAPI(title="Lego Builder API")

# Configure CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite dev server default port
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Simple JSON file storage
DB_FILE = "creations_db.json"

def load_creations():
    """Load creations from JSON file"""
    if not os.path.exists(DB_FILE):
        return []
    with open(DB_FILE, 'r') as f:
        return json.load(f)

def save_creations(creations):
    """Save creations to JSON file"""
    with open(DB_FILE, 'w') as f:
        json.dump(creations, f, indent=2)

@app.get("/")
async def root():
    """Health check endpoint"""
    return {"status": "ok", "message": "Lego Builder API"}

@app.post("/api/creations")
async def create_creation(creation: Dict[str, Any]):
    """Save a new Lego creation"""
    try:
        creations = load_creations()

        # Generate new ID
        new_id = max([c.get('id', 0) for c in creations], default=0) + 1

        # Create new creation record
        now = datetime.utcnow().isoformat()
        new_creation = {
            "id": new_id,
            "name": creation.get("name", "Untitled"),
            "bricks": creation.get("bricks", []),
            "created_at": now,
            "updated_at": now
        }

        creations.append(new_creation)
        save_creations(creations)

        return new_creation
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/creations")
async def get_all_creations():
    """Retrieve all saved creations"""
    try:
        creations = load_creations()
        # Sort by updated_at descending
        creations.sort(key=lambda x: x.get('updated_at', ''), reverse=True)
        return creations
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/creations/{creation_id}")
async def get_creation(creation_id: int):
    """Retrieve a specific creation by ID"""
    try:
        creations = load_creations()
        creation = next((c for c in creations if c['id'] == creation_id), None)

        if not creation:
            raise HTTPException(status_code=404, detail="Creation not found")

        return creation
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.put("/api/creations/{creation_id}")
async def update_creation(creation_id: int, creation: Dict[str, Any]):
    """Update an existing creation"""
    try:
        creations = load_creations()

        # Find the creation
        index = next((i for i, c in enumerate(creations) if c['id'] == creation_id), None)

        if index is None:
            raise HTTPException(status_code=404, detail="Creation not found")

        # Update fields
        creations[index]['name'] = creation.get('name', creations[index]['name'])
        creations[index]['bricks'] = creation.get('bricks', creations[index]['bricks'])
        creations[index]['updated_at'] = datetime.utcnow().isoformat()

        save_creations(creations)

        return creations[index]
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.delete("/api/creations/{creation_id}")
async def delete_creation(creation_id: int):
    """Delete a creation"""
    try:
        creations = load_creations()

        # Find and remove the creation
        initial_length = len(creations)
        creations = [c for c in creations if c['id'] != creation_id]

        if len(creations) == initial_length:
            raise HTTPException(status_code=404, detail="Creation not found")

        save_creations(creations)

        return {"message": "Creation deleted successfully"}
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
