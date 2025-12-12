export type ExpenseCategory = 
    | "Food" 
    | "Transport" 
    | "Entertainment" 
    | "Utilities" 
    | "Luxury Expense" 
    | "Other" 
    | "Healthcare" 
    | "Clothing" 
    | "Education" 
    | "Housing" 
    | "Travel" 
    | "Dining Out" 
    | "Groceries" 
    | "Bills" 
    | "Subscriptions" 
    | "Miscellaneous";

export interface ExpenseDataType {
    _id: string;
    id: number;
    title: string;
    description: string;
    amount: number;
    date_ms: number;
    category: string;
    expenseCategory: ExpenseCategory;
    userId: string;
    createdAt: number;
    image: string;
}
