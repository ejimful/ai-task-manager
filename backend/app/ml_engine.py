from datetime import datetime, timezone
import math

def calculate_priority_score(due_date: datetime, base_priority: int) -> float:
    """
        Score = 1 / (1 + exp(-z))
    """
    # Time Urgency
    now = datetime.now(timezone.utc)
    if due_date.tzinfo is None:
        due_date = due_date.replace(tzinfo=timezone.utc)

    time_diff = (due_date - now).total_seconds() / 3600
    
    time_feature = 100 / (max(time_diff, 0.1) + 1)
    
    # User Importance
    priority_feature = base_priority * 2.0
    
    # linear combination
    z = (0.6 * time_feature) + (0.4 * priority_feature) - 5.0
    
    # Sigmoid func
    score = 1 / (1 + math.exp(-z))
    
    return round(score, 4)