# Re-import required libraries due to code execution environment reset
import random
import uuid
from datetime import datetime, timedelta
import json
# Define income category price ranges for realistic income data
income_categories = {
    "Salary":  (100000, 100000),
    "Investment": (1000, 20000),
    "Other": (500, 15000),
    "Gift": (200, 10000),
    "Savings": (1000, 30000)
}
income_titles = {
    "Salary": "Monthly salary",
    "Investment": "Stock dividend",
    "Other": "Freelance work",
    "Gift": "Birthday gift",
    "Savings": "Transferred to savings"
}

description_options = ["No comment", "Monthly deposit", "Credited to account", "Direct transfer", "Paid via UPI"]
index=0
# Function to generate realistic income transactions
def generate_income_transaction(date: datetime):
    global index
    category = random.choice(list(income_categories.keys()))
    min_amount, max_amount = income_categories[category]
    amount = round(random.uniform(min_amount, max_amount), 2)
    index+=1
    return {
        "_id": str(uuid.uuid4().hex[:24]),
        "id": index,
        "title": income_titles[category],
        "description": random.choice(description_options),
        "amount": amount,
        "date_ms": int(date.timestamp() * 1000),
        "category": "Income",
        "userId": "user_2vNqPrr3YRumJ0BRCbRThn6etH0",
        "createdAt": int((date + timedelta(seconds=random.randint(0, 300))).timestamp() * 1000),
        "incomeCategory": category,
        "image": "https://cdni.iconscout.com/illustration/premium/thumb/girl-saving-money-in-piggy-bank-illustration-download-svg-png-gif-file-formats--capital-currency-people-illustrations-4319294.png",
    }

# Start date for 1 year ago
income_start_date = datetime.now() - timedelta(days=365)

# Generate 4 income transactions per month for 12 months
income_transactions = []
for month in range(12):
    for _ in range(4):
        day_offset = random.randint(0, 27)
        transaction_date = income_start_date + timedelta(days=month*30 + day_offset, hours=random.randint(0, 23), minutes=random.randint(0, 59))
        income_transactions.append(generate_income_transaction(transaction_date))

income_transactions[:3]  # Show sample output




with open("dummy-incomes.json","w") as f:
    json.dump(income_transactions,f)