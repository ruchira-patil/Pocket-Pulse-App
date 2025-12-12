import random
import uuid
import time
from datetime import datetime, timedelta
import json
# Constants
categories = [
    "Food", "Transport", "Entertainment", "Utilities", "Luxury Expense", "Other",
    "Healthcare", "Clothing", "Education", "Housing", "Travel", "Dining Out",
    "Groceries", "Bills", "Subscriptions", "Miscellaneous"
]
titles = {
    "Food": "Grocery shopping",
    "Transport": "Train ticket",
    "Entertainment": "Movie night",
    "Utilities": "Electricity bill",
    "Luxury Expense": "New gadget",
    "Other": "Misc payment",
    "Healthcare": "Pharmacy bill",
    "Clothing": "New clothes",
    "Education": "Course fee",
    "Housing": "Rent payment",
    "Travel": "Trip booking",
    "Dining Out": "Dinner out",
    "Groceries": "Vegetable shopping",
    "Bills": "Internet bill",
    "Subscriptions": "Netflix subscription",
    "Miscellaneous": "Uncategorized spend"
}
description_options = ["No comment", "Paid via UPI", "Monthly payment", "Online purchase", "One-time payment"]

category_price_ranges = {
    "Food": (100, 1500),
    "Transport": (50, 2000),
    "Entertainment": (100, 2500),
    "Utilities": (500, 5000),
    "Luxury Expense": (5000, 50000),
    "Other": (100, 5000),
    "Healthcare": (200, 10000),
    "Clothing": (300, 7000),
    "Education": (1000, 30000),
    "Housing": (5000, 25000),
    "Travel": (1000, 15000),
    "Dining Out": (150, 2500),
    "Groceries": (200, 4000),
    "Bills": (300, 4000),
    "Subscriptions": (100, 1000),
    "Miscellaneous": (50, 5000)
}
start_date = datetime.now() - timedelta(days=370)
transactions = []
index=0
def generate_realistic_transaction(date: datetime):
    global index
    category = random.choice(categories)
    min_price, max_price = category_price_ranges[category]
    amount = round(random.uniform(min_price, max_price), 2)
    index+=1
    return {
        "_id": str(uuid.uuid4().hex[:24]),
        "id": index,
        "title": titles[category],
        "description": random.choice(description_options),
        "amount": amount,
        "date_ms": int(date.timestamp() * 1000),
        "category": "Expense",
        "userId": "user_2vNqPrr3YRumJ0BRCbRThn6etH0",
        "createdAt": int((date + timedelta(seconds=random.randint(0, 300))).timestamp() * 1000),
        "expenseCategory": category,
        "image": "https://media.istockphoto.com/id/524892918/vector/smashed-piggy-bank.jpg?s=612x612&w=0&k=20&c=3DK94k8BdZxE8e1hkFUUyGfhrHWkF2_PDsSbZ3qsckE=",
    }

# Regenerate data with realistic amounts
realistic_transactions = []

for month in range(12):
    for _ in range(30):
        random_day = random.randint(0, 27)
        transaction_date = start_date + timedelta(days=month*30 + random_day, hours=random.randint(0, 23), minutes=random.randint(0, 59))
        realistic_transactions.append(generate_realistic_transaction(transaction_date))

realistic_transactions[:3]  # Show sample output again

with open("dummy-expenses.json","w") as f:
    json.dump(realistic_transactions,f)