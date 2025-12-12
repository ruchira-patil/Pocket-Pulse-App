import React, { useEffect } from "react";
import { GoalDataType } from "../../types/goal";
import { ExpenseCategory, ExpenseDataType } from "../../types/expense";
import Dashboard from "./Dashboard";
import { IncomeDataType } from "../../types/income";
import { useUser } from '@clerk/clerk-react';
import { backendURL } from "../../App";
import QRScanner from "../../sections/QRCodeReader";
import { useNavigate } from "react-router";
import { DummyExpenses } from "./Expenses/DummyExpenses";
import { DummyIncomes } from "./Incomes/DummyIncomes";
import { DummyGoalsData } from "./Goals/DummyGoalData";


export default function Home() {
    const { user } = useUser();

    const [goalsList, setGoalsList] = React.useState<GoalDataType[]>([])
    const [incomesData, setIncomesData] = React.useState<IncomeDataType[]>([]);
    const [expensesList, setExpensesList] = React.useState<ExpenseDataType[]>([]);
    const navigate = useNavigate();
    async function fetchGoals() {
        try {
            const response = await fetch(`${backendURL}/api/goal/get-goals`, {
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

            setGoalsList([...data, ...DummyGoalsData].sort((a, b) => b.createdAt - a.createdAt));
        } catch (error) {
            console.error("Error fetching incomes:", error);
        }
    }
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

            setExpensesList([...data, ...DummyExpenses.sort((a, b) => b.createdAt - a.createdAt)]);
        } catch (error) {
            console.error("Error fetching incomes:", error);
        }
    }
    async function fetchIncomes() {
        try {

            const response = await fetch(`${backendURL}/api/income/get-incomes`, {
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

            setIncomesData(() => [...data, ...DummyIncomes].sort((a, b) => b.createdAt - a.createdAt));
        } catch (error) {
            console.error("Error fetching incomes:", error);
        }
    }
    useEffect(() => {
        fetchGoals();
        fetchExpenses();
        fetchIncomes();
    }
        , [user]);
    return (
        <>
            <Dashboard incomes={incomesData} expenses={expensesList} goals={goalsList} username={user?.fullName || ""} />
            <div className="fixed bottom-20 right-0 m-4 z-99999">
                <button className="bg-white text-white px-4 py-2 rounded-4xl shadow w-20 h-20 flex items-center justify-center " onClick={() => {
                    navigate("/gpay-design");
                }} >
                    <img src="https://cdn-icons-png.flaticon.com/512/1341/1341632.png" style={{
                        maxWidth: "50px",
                        height: "50px",
                    }} alt="" />
                </button>
            </div>
        </>
    );
}
