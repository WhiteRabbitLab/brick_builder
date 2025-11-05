"""
Database configuration and models for Lego Builder application.
Uses SQLite for simplicity and SQLAlchemy for ORM.
"""

from sqlalchemy import create_engine, Column, Integer, String, DateTime, Text
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from datetime import datetime

# SQLite database URL
SQLALCHEMY_DATABASE_URL = "sqlite:///./lego_builder.db"

# Create engine
engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False}  # Needed for SQLite
)

# Create session factory
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Create base class for models
Base = declarative_base()


class Creation(Base):
    """
    Model for storing Lego creations.

    Stores the complete state of a user's Lego build including
    all brick positions, types, colors, and rotations.
    """
    __tablename__ = "creations"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    bricks_data = Column(Text, nullable=False)  # JSON string of brick data
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def __repr__(self):
        return f"<Creation(id={self.id}, name='{self.name}', created_at={self.created_at})>"
