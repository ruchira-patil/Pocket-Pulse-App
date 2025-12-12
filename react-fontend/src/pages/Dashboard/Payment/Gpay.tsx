import React, { useState } from 'react';
import PaymentSuccess from '../../../sections/PaymentSuccess';
import BhimPayInterface from '../../../sections/BhimPayInterface';
import PaymentLoading from '../../../sections/PaymentLoading';
import AmountInput from '../../../sections/AmountInput';
import QRScanner from '../../../sections/QRCodeReader';
import { useUser } from '@clerk/clerk-react';
import { backendURL } from '../../../App';
import { ExpenseDataType } from '../../../types/expense';
import { useNavigate } from 'react-router';

type Props = {}

function Gpay({ }: Props) {
    const { user } = useUser();
    const [step, setStep] = React.useState<'scan' | 'amount' | 'pay' | 'loading' | 'success'>('scan');
    const [amount, setAmount] = React.useState<number>(0);
    const [upiId, setUpiId] = React.useState<string>("");
    const [comment, setComment] = React.useState<string>("");
    const [name, setName] = React.useState<string>("");
    const [category,setCategory] = useState<string>("other")
    const navigate = useNavigate();
    async function handleBackendPayment() {
        if(!user) return;
        const expense:ExpenseDataType = {
            id: 0,
            expenseCategory: category || "UPI",
            userId: user?.id ,
            amount: amount,
            title: "UPI Payment to " + (name??upiId),
            description: comment || "No comment",
            category: "Expense",
            createdAt: Date.now(),
            image: 'https://media.istockphoto.com/id/524892918/vector/smashed-piggy-bank.jpg?s=612x612&w=0&k=20&c=3DK94k8BdZxE8e1hkFUUyGfhrHWkF2_PDsSbZ3qsckE=',
            date_ms: Date.now(),
        } as any;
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
        } catch (error) {
            console.error("Error adding expense:", error);
        }
    }
    const handlePayment = () => {
        setStep('loading'); 
        handleBackendPayment()
        setTimeout(() => {
            setStep('success'); 
            setTimeout(() => {
                navigate(-1)
            }
            , 2000);
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-white">
            {step === 'scan' && (
                <QRScanner
                    setUPIID={(upiId: string) => {
                        setUpiId(upiId);
                        setStep('amount'); 
                    }}
                    setName={(name: string) => setName(name)}
                />
            )}

            {step === 'amount' && (
                <AmountInput
                    onPay={(enteredAmount, enteredComment) => {
                        setAmount(enteredAmount);
                        setComment(enteredComment);
                        setStep('pay'); 
                    }}
                    changeAmount={(enteredAmount) => {
                        setAmount(enteredAmount);
                    }}
                    setCategory={(category) => setCategory(category)}
                    name={name}
                    upiId={upiId}
                />
            )}

            {step === 'pay' && (
                <BhimPayInterface
                    amount={amount}
                    upiId={upiId}
                    name={name}
                    onPay={handlePayment} 
                />
            )}

            {step === 'loading' && (
                <PaymentLoading
                    name={name}
                    upiId={upiId}
                    amount={amount}
                />
            )}

            {step === 'success' && (
                <PaymentSuccess
                    amount={amount}
                    upiId={upiId}
                    name={name}
                />
            )}
        </div>
    );
}

export default Gpay;