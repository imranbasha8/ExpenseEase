import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Expense from './components/Expense'
import HomeForm from './components/HomeForm'
import { v4 as uuidv4 } from 'uuid';
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Outlet } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


function Layout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>

  )
}

function App() {
  const [expense, setExpense] = useState({ description: "", amount: "", category: "food" })
  const [allExpenses, setAllExpenses] = useState(() => {
    const saved = localStorage.getItem("expense")
    return saved ? JSON.parse(saved) : []
  })

  const saveToLS = (newExpenses) => {
    localStorage.setItem("expense", JSON.stringify(newExpenses))
  }
  const handleSave = () => {
    if (expense.description === "" || expense.amount === "" || Number(expense.amount) <= 0) {
      toast.error("Please enter valid details!", { autoClose: 1000 });
      return;
    }

    let newExpenses;
    if (expense.id){
      newExpenses = allExpenses.map((e)=>
      e.id === expense.id? {...expense} : e
    )
    }
    else{
      newExpenses = [...allExpenses, { ...expense, id: uuidv4() }];
    }
    
    setAllExpenses(newExpenses);
    setExpense({ description: "", amount: "", category: "food" });
    saveToLS(newExpenses);

    toast.success("Expense added successfully!", { autoClose: 1000 });
  };

  const handleChange = (e) => {
    setExpense({ ...expense, [e.target.name]: e.target.value })
  }

  const router = createBrowserRouter([{
    path: '/',
    element: <Layout />,
    children: [
      { path: "/", element: <HomeForm expense={expense} handleChange={handleChange} handleSave={handleSave} /> },
      {
        path: "/expenses", element: <Expense allExpenses={allExpenses}
          setAllExpenses={setAllExpenses}
          saveToLS={saveToLS}
          setExpense={setExpense} />
      }
    ]
  }])

  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer />
    </>
  )
}

export default App
