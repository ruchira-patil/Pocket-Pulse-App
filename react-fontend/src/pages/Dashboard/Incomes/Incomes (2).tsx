import React, { useEffect } from 'react'
import IncomeList from './Income'
import AddIncomeButton from './AddIncomeButton'
import { useUser } from '@clerk/clerk-react';
import { IncomeDataType } from '../../../types/income';
import { backendURL } from '../../../App';
import { DummyIncomes } from './DummyIncomes';

type Props = {}

function Incomes({ }: Props) {
  const { user } = useUser();

  const [incomesData, setIncomesData] = React.useState<IncomeDataType[]>([]);
  // useEffect(() => {
  //   console.log(incomesData)
  // }, [incomesData]);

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
    fetchIncomes();
  }
    , [user]);
  async function addIncome(income: Omit<IncomeDataType, "id" | "createdAt">) {
    try {
      const response = await fetch(`${backendURL}/api/income/create-income`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...income,
          userId: user?.id,
        }),
      });
      const data = await response.json();
      console.log(data);
      setIncomesData((prev) => [
        ...prev,
        {
          ...income,
          id: prev.length + 1,
          createdAt: Date.now(),
        },
      ]);
    } catch (error) {
      console.error("Error adding income:", error);
    }
  }
  async function deleteIncome(income: IncomeDataType) {
    try {
      const response = await fetch(`${backendURL}/api/income/delete-income/${income._id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: user?.id,
        }),
      });
      const data = await response.json();
      setIncomesData((prev) => prev.filter((income_) => income_._id !== income._id));
    } catch (error) {
      console.error("Error deleting income:", error);
    }
  }
  return (
    <div>
      <AddIncomeButton onAddIncome={addIncome} />

      <IncomeList key={incomesData.length} incomes={incomesData} deleteIncome={deleteIncome} />
    </div>
  )
}

export default Incomes