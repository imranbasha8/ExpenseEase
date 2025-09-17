import React,{use, useState} from 'react'
import { FaEdit } from "react-icons/fa"
import { MdDelete } from "react-icons/md"
import { NavLink } from 'react-router-dom'

const Expense = ({ allExpenses, setAllExpenses, saveToLS, setExpense }) => {
  const [filter,setFilter] = useState("all")
  const [filteredExpenses,setFilteredExpenses] = useState(allExpenses)

  const handleFilter = (e) => {
  const selected = e.target.value
  setFilter(selected)

  const filterExpenses = selected === "all" 
    ? allExpenses
    : allExpenses.filter(expense => expense.category === selected)
  setFilteredExpenses(filterExpenses)
}


  const handleDelete = (e, expenseid) => {
    const newExpenses = allExpenses.filter((expense) => expense.id !== expenseid)
    setAllExpenses(newExpenses)
    setFilteredExpenses(newExpenses)
    saveToLS(newExpenses)
  }

  const handleEdit = (e, expenseid) => {
    const editExpense = allExpenses.filter((expense) => expense.id === expenseid)
    setExpense({ ...editExpense[0] })
    // const newExpenses = allExpenses.filter((expense) => expense.id !== expenseid)
    // setAllExpenses(newExpenses)
    // saveToLS(newExpenses)
  }

  const totalAmount = () =>
    filteredExpenses.reduce((prev, current) => prev + Number(current.amount), 0)

  return (
    <div className="flex flex-col bg-slate-200 w-11/12 sm:w-3/4 md:w-1/2 mx-auto my-10 rounded-3xl p-4 pb-10 md:pb-5">

      {allExpenses.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-10 space-y-4">
          <h1 className="text-lg sm:text-xl font-bold">No expenses to show</h1>
          <NavLink
            to="/"
            className="px-4 py-2 font-bold border rounded-md bg-blue-500 text-white hover:bg-blue-600 transition"
          >
            Add Expense
          </NavLink>
        </div>
      ) : (
        <>
        <div className='w-full font-bold mx-2 mb-2 flex gap-4'>
          <h1>Filter by Category: </h1>
          <select name="filter"
          value={filter}
          onChange={handleFilter}
          id="">
            <option value="all">All</option>
            <option value="food">Food</option>
            <option value="shopping">Shopping</option>
            <option value="trasport">Transport</option>
            <option value="others">Others</option>
          </select>
        </div>
          {/* Table wrapper for scroll on mobile */}
          <div className="overflow-x-auto">
            <table className="table-auto w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-200 text-sm sm:text-base md:text-lg font-bold">
                  <th className="border border-gray-300 px-2 sm:px-4 py-2">Description</th>
                  <th className="border border-gray-300 px-2 sm:px-4 py-2">Amount</th>
                  <th className="border border-gray-300 px-2 sm:px-4 py-2">Category</th>
                  <th className="border border-gray-300 px-2 sm:px-4 py-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredExpenses.map((expense) => (
                  <tr key={expense.id} className="text-center text-sm sm:text-base">
                    <td className="border border-gray-300 px-2 sm:px-4 py-2 break-words max-w-[150px] sm:max-w-xs">
                      {expense.description}
                    </td>
                    <td className="border border-gray-300 px-2 sm:px-4 py-2">
                      ₹{expense.amount}
                    </td>
                    <td className="border border-gray-300 px-2 sm:px-4 py-2">
                      {expense.category}
                    </td>
                    <td className="border border-gray-300 px-2 sm:px-4 py-2 flex gap-2 justify-center">
                      <NavLink
                        to="/"
                        onClick={(e) => handleEdit(e, expense.id)}
                        className="bg-yellow-500 text-white px-2 py-1 rounded flex items-center justify-center hover:bg-yellow-600"
                      >
                        <FaEdit />
                      </NavLink>
                      <button
                        onClick={(e) => handleDelete(e, expense.id)}
                        className="bg-red-500 text-white px-2 py-1 rounded flex items-center justify-center hover:bg-red-600"
                      >
                        <MdDelete />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Total */}
          <div className="mt-auto">
            <h1 className="text-center font-bold text-lg sm:text-xl mt-3">
              Total Amount: ₹{totalAmount()}
            </h1>
          </div>
        </>
      )}
    </div>
  )
}

export default Expense
