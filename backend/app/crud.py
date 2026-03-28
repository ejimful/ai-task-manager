from sqlalchemy.orm import Session
from . import models, schemas, ml_engine
import datetime

# Read
def get_task(db: Session, task_id: int):
    return db.query(models.Task).filter(models.Task.id == task_id).first()

def get_tasks(db: Session, skip: int = 0, limit: int = 100):
    tasks = db.query(models.Task).all()
    
    for task in tasks:
        if not task.is_completed:
            task.ai_priority_score = ml_engine.calculate_priority_score(
                task.due_date, task.base_priority
            )
    return sorted(tasks, key=lambda x: getattr(x, 'ai_priority_score', 0), reverse=True)

# Create
def create_task(db: Session, task: schemas.TaskCreate):
    ai_score = ml_engine.calculate_priority_score(task.due_date, task.base_priority)
    
    db_task = models.Task(
        **task.dict(),
        ai_priority_score=ai_score
    )
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task

# Update
def update_task(db: Session, task_id: int, task_update: schemas.TaskUpdate):
    db_task = get_task(db, task_id)
    if not db_task:
        return None

    update_data = task_update.dict(exclude_unset=True)
    
    for key, value in update_data.items():
        setattr(db_task, key, value)
    
    db.commit()
    db.refresh(db_task)
    return db_task

# Delete
def delete_task(db: Session, task_id: int):
    db_task = get_task(db, task_id)
    if db_task:
        db.delete(db_task)
        db.commit()
    return db_task