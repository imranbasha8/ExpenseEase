import React from 'react'
import { NavLink } from 'react-router-dom'

const HomeForm = ({ expense, handleChange, handleSave }) => {
    return (
        <div className="flex flex-col min-h-100 bg-slate-200 
      w-11/12 sm:w-3/4 md:w-1/2 lg:w-1/3 
      mx-auto my-6 rounded-3xl p-6 shadow-lg pb-20">

            <div className="flex flex-col gap-4 w-full">
                <h1 className="font-bold text-xl sm:text-2xl text-center">
                    ExpenseEase - make tracking expenses easy
                </h1>

                {/* Description */}
                <div className="flex flex-col">
                    <label htmlFor="description" className="font-bold text-lg">Description</label>
                    <input
                        type="text"
                        name="description"
                        value={expense.description}
                        onChange={handleChange}
                        className="border rounded p-2"
                        placeholder="Enter expense description"
                    />
                </div>

                {/* Amount */}
                <div className="flex flex-col">
                    <label htmlFor="amount" className="font-bold text-lg">Amount</label>
                    <input
                        type="number"
                        name="amount"
                        value={expense.amount}
                        onChange={handleChange}
                        className="border rounded p-2"
                        placeholder="Enter amount"
                    />
                </div>

                {/* Category */}
                <div className="flex flex-col">
                    <label htmlFor="category" className="font-bold text-lg">Category</label>
                    <select
                        name="category"
                        value={expense.category}
                        onChange={handleChange}
                        className="border rounded p-2"
                    >
                        <option value="food">Food</option>
                        <option value="transport">Transport</option>
                        <option value="shopping">Shopping</option>
                        <option value="others">Others</option>
                    </select>
                </div>

                {/* Buttons */}
                <button
                    onClick={handleSave}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                            handleSave();
                        }
                    }}

                    className="bg-blue-500 text-white text-lg sm:text-xl font-bold py-2 rounded mt-2 hover:bg-blue-600"
                >
                    Add Expense
                </button>

                <NavLink
                    to="/expenses"
                    className="bg-green-500 text-lg sm:text-xl font-bold text-white py-2 rounded mt-2 hover:bg-green-600 text-center"
                >
                    View Expenses
                </NavLink>
            </div>
        </div>
    )
}

export default HomeForm
