import React from 'react';
import './ExpenseFilter.css';
import PropTypes from 'prop-types';
import { years } from '../../dates';

const ExpensesFiter = ({ selected, onChangeFitler }) => {
  const handleClick = (e) => {
    onChangeFitler(e.target.value);
  };
  return (
    <div className="expenses-filter">
      <div className="expenses-filter__control">
        <label htmlFor="year">
          Filter by year
          <br />
          <select id="year" value={selected} onChange={handleClick}>
            {years().map((year) => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
};

ExpensesFiter.propTypes = {
  onChangeFitler: PropTypes.func.isRequired,
  selected: PropTypes.string.isRequired,
};

export default ExpensesFiter;
