from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional

# Schema Definitions for Task Management API
class TaskBase(BaseModel):
    title: str = Field(..., min_length=1, max_length=100, description="Task title")
    description: Optional[str] = Field(None, description="Description of the task")
    due_date: datetime = Field(..., description="Due date")
    base_priority: int = Field(default=3, ge=1, le=5, description="User-defined priority (1-5)")

class TaskCreate(TaskBase):
    pass

class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    due_date: Optional[datetime] = None
    base_priority: Optional[int] = Field(None, ge=1, le=5)
    is_completed: Optional[bool] = None

class Task(TaskBase):
    id: int
    is_completed: bool
    ai_priority_score: float = Field(..., description="Logistic Regression calculated priority score")
    created_at: datetime

    class Config:
        # Let Pydantic loads SQLAlchemy models directly
        from_attributes = True 