from sqlalchemy import Column, Integer, String, Boolean, Float, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from .database import Base
import datetime

# User
class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String, unique=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    
    tasks = relationship("Task", back_populates="owner")

# Task
class Task(Base):
    __tablename__ = "tasks"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(String)
    due_date = Column(DateTime, default=datetime.datetime.utcnow)
    base_priority = Column(Integer, default=3)
    ai_priority_score = Column(Float, default=0.0)
    is_completed = Column(Boolean, default=False)
    
    user_id = Column(Integer, ForeignKey("users.id"))

    owner = relationship("User", back_populates="tasks")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)