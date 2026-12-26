import React, { useState } from 'react';
import './Expenses.css';
import ReactPaginate from 'react-paginate';
import Card from '../Ui/Card';
import ExpensesFiter from './ExpensesFiter';
import BarChart from '../Chart/BarChart';
import { useGetUserExpensesQuery } from '../../features/user/statusSlice';
import ExpenseItem from './ExpenseItem';
import { currentYear } from '../../dates';

const EXPENSES_PER_PAGE = 3;

const Expenses = () => {
  const { data = [] } = useGetUserExpensesQuery();
  const [filterYear, setFilterYear] = useState(String(currentYear()));
  const [selectedPage, setSelectedPage] = useState(0);

  const filterChangeHandler = (selectedyear) => {
    setFilterYear(selectedyear);
    setSelectedPage(0);
  };

  const expenses = data.filter((item) => item.date.startsWith(filterYear));
  const pageCount = Math.ceil(expenses.length / EXPENSES_PER_PAGE);
  // The last page can disappear when an expense is deleted
  const page = Math.max(0, Math.min(selectedPage, pageCount - 1));
  const firstItem = page * EXPENSES_PER_PAGE;

  return (
    <div>
      <Card className="expenses">
        <ExpensesFiter
          selected={filterYear}
          onChangeFitler={filterChangeHandler}
        />
        <BarChart expenses={expenses} />
        {expenses.length === 0 && (
          <h2 className="text-warning">No Expenses Found</h2>
        )}
        <ul className="expenses-list">
          {expenses.slice(firstItem, firstItem + EXPENSES_PER_PAGE).map((expense) => (
            <ExpenseItem
              key={expense.id}
              title={expense.title}
              amount={expense.amount}
              date={expense.date}
              id={expense.id}
            />
          ))}
        </ul>
        {pageCount > 1 && (
          <ReactPaginate
            previousLabel="Previous"
            nextLabel="Next"
            pageCount={pageCount}
            forcePage={page}
            onPageChange={({ selected }) => setSelectedPage(selected)}
            containerClassName="paginationBttns"
            previousLinkClassName="previousBttn"
            nextLinkClassName="nextBttn"
            activeClassName="paginationActive"
          />
        )}
      </Card>
    </div>
  );
};

export default Expenses;
