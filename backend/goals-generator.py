import random
import uuid
from datetime import datetime, timedelta
import json

# Predefined goals with mapped GoalCategory
goal_templates = [
    ("Buy a home", "Home", 3000000, 10000000),
    ("Buy a new laptop", "Education", 50000, 250000),
    ("Vacation in Europe", "Travel", 100000, 500000),
    ("Start a business", "Business", 500000, 3000000),
    ("Medical emergency fund", "Emergency Fund", 50000, 300000),
    ("Save for retirement", "Retirement", 2000000, 5000000),
    ("Pay for child’s education", "Family", 100000, 1000000),
    ("Donate to charity", "Charity", 10000, 150000),
    ("Upgrade home furniture", "Home", 40000, 300000),
    ("Emergency savings", "Emergency Fund", 10000, 200000),
    ("Wedding fund", "Personal", 200000, 1000000),
    ("Festival budget", "Other", 10000, 80000),
    ("Fitness tracker", "Health", 8000, 50000),
    ("Health insurance premium", "Health", 20000, 100000),
    ("Investment capital", "Business", 100000, 1000000),
    ("Online course", "Education", 10000, 75000),
    ("Retirement mutual fund", "Retirement", 500000, 2500000),
    ("Home renovation", "Home", 50000, 1000000),
    ("Buy books", "Education", 2000, 15000),
    ("Important backup fund", "Important", 50000, 250000)
]

# Goal generator
def generate_goal(start_date: datetime, index: int):
    title, category, min_amt, max_amt = random.choice(goal_templates)
    amount = random.randint(min_amt, max_amt)
    created_at = start_date + timedelta(days=index * 15)
    deadline = created_at + timedelta(days=random.randint(90, 365))
    goal_id = uuid.uuid4().hex[:24]
    collected = []
    collected_sum = 0

    # Create collectedAmounts
    while collected_sum < amount * 0.75:
        collected_amt = random.randint(1000, int(amount * 0.2))
        if collected_sum + collected_amt > amount:
            break
        collected_sum += collected_amt
        collect_date = created_at + timedelta(days=random.randint(1, 300))
        if collect_date >= deadline:
            break
        collected.append({
            "date_ms": int(collect_date.timestamp() * 1000),
            "amount": collected_amt,
            "_id": uuid.uuid4().hex[:24]
        })

    return {
        "_id": goal_id,
        "id": index,
        "title": title,
        "description": "Generated for testing",
        "amount": amount,
        "date_ms": int(deadline.timestamp() * 1000),
        "category": "Goal",
        "userId": "user_2vNqPrr3YRumJ0BRCbRThn6etH0",
        "createdAt": int(created_at.timestamp() * 1000),
        "goalCategory": category,
        "image": "https://cdn-icons-png.flaticon.com/512/5324/5324945.png",
        "collectedAmounts": collected,
    }

# Generate goals
goal_start = datetime.now() - timedelta(days=365)
goals_data = [generate_goal(goal_start, i) for i in range(20)]

# Save to file
with open("dummy-goals.json", "w") as f:
    json.dump(goals_data, f, indent=2)

