import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FaBars, FaTimes } from 'react-icons/fa'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
      {/* Logo */}
      <div className="text-2xl font-bold">
        <NavLink to="/">ExpenseEase</NavLink>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-10 text-lg">
        <li>
          <NavLink to="/" className="hover:text-gray-400">
            Add Expense
          </NavLink>
        </li>
        <li>
          <NavLink to="/expenses" className="hover:text-gray-400">
            Your Expenses
          </NavLink>
        </li>
      </ul>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-2xl"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <FaTimes /> : <FaBars />}
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="absolute top-16 right-0 bg-gray-800 w-2/3 p-6 flex flex-col gap-6 text-lg md:hidden">
          <li>
            <NavLink to="/" onClick={() => setIsOpen(false)} className="hover:text-gray-400">
              Add Expense
            </NavLink>
          </li>
          <li>
            <NavLink to="/expenses" onClick={() => setIsOpen(false)} className="hover:text-gray-400">
              Your Expenses
            </NavLink>
          </li>
        </ul>
      )}
    </nav>
  )
}

export default Navbar
