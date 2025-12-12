import React, { useEffect } from 'react'
import ExpenseList from './Expense'
import { ExpenseDataType, ExpenseCategory } from '../../../types/expense'
import AddExpenseButton from './AddExpenseButton';
import { useUser } from '@clerk/clerk-react';
import { backendURL } from '../../../App';
import { useNavigate } from 'react-router';
import { DummyExpenses } from './DummyExpenses';

type Props = {}

function Expenses({ }: Props) {
    const { user } = useUser();
    const [expensesList, setExpensesList] = React.useState<ExpenseDataType[]>(DummyExpenses);
    const navigate = useNavigate();
    async function fetchExpenses() {
        try {
            const response = await fetch(`${backendURL}/api/expense/get-expenses`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    userId: user?.id,
                }),
            });
            const data = await response.json();
            console.log(data);
            console.log(data.map((expense: any, index: number) => ({
                ...expense,
                id: expense._id,
                userId: index + 1,
                createdAt: new Date(expense.createdAt),
            })));

            setExpensesList([...DummyExpenses,...data].sort((a, b) => b.createdAt - a.createdAt));
        } catch (error) {
            console.error("Error fetching incomes:", error);
        }
    }
    useEffect(() => {
        fetchExpenses();
    }
        , [user]);




    async function addExpense(expense: Omit<ExpenseDataType, "id" | "createdAt">) {
        try {
            const response = await fetch(`${backendURL}/api/expense/create-expense`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    ...expense,
                    userId: user?.id,
                }),
            });
            const data = await response.json();
            console.log(data);
            setExpensesList((prev) => [
                ...prev,
                {
                    ...expense,
                    id: prev.length + 1,
                    createdAt: Date.now(),
                },
            ]);
        } catch (error) {
            console.error("Error adding expense:", error);
        }
    }

    async function deleteExpense(expense: ExpenseDataType) {
        try {
            const response = await fetch(`${backendURL}/api/expense/delete-expense/${expense._id}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    userId: user?.id,
                }),
            });
            const data = await response.json();
            console.log(data);
            setExpensesList((prev) => prev.filter((item) => item._id !== expense._id));
        }
        catch (error) {
            console.error("Error deleting expense:", error);
        }
    }


    return (
        <div>
            <AddExpenseButton onAddExpense={addExpense} />
            <ExpenseList key={expensesList.length} expenses={expensesList} deleteExpense={deleteExpense} />
            <div className="fixed bottom-20 left-0 m-4 z-99999">
                <button className="bg-white text-white px-4 py-2 rounded-4xl shadow w-20 h-20 flex items-center justify-center " onClick={() => {
                    navigate("/gpay-design");
                }} >
                    <img src="https://cdn-icons-png.flaticon.com/512/1341/1341632.png" style={{
                        maxWidth: "50px",
                        height: "50px",
                    }} alt="" />
                </button>
            </div>
        </div>
    );
}

export default Expenses;