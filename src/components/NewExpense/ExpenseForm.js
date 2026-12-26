import React from 'react';
import './ExpenseForm.css';
import PropTypes from 'prop-types';
import {
  usePostUserExpensesMutation,
  errorMessages,
} from '../../features/user/statusSlice';

import useForm from '../Hooks/useForm';
import Alert from '../../containers/auth/Alert';
import { FIRST_DATE, lastDate } from '../../dates';

const ExpenseForm = ({ onCancel }) => {
  const { form, handleChange, clearForm } = useForm({
    title: '',
    amount: '',
    date: '',
  });

  const [postUserExpenses, { error }] = usePostUserExpensesMutation();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await postUserExpenses(form);
    if (!result.error) clearForm();
  };

  return (
    <form action="" onSubmit={handleSubmit}>
      {error && <Alert messages={errorMessages(error)} />}
      <div className="new-expense__controls">
        <div className="new-expense__control">
          <label htmlFor="title">
            Title
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <div className="new-expense__control">
          <label htmlFor="amount">
            Amount
            <input
              type="number"
              min="0.01"
              step="0.01"
              name="amount"
              value={form.amount}
              onChange={handleChange}
              required
            />
          </label>
        </div>
        <div className="new-expense__control">
          <label htmlFor="date">
            Date
            <input
              type="date"
              min={FIRST_DATE}
              max={lastDate()}
              name="date"
              value={form.date}
              onChange={handleChange}
              required
            />
          </label>
        </div>
      </div>
      <div className="new-expense__actions">
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit">Add Expense</button>
      </div>
    </form>
  );
};

ExpenseForm.propTypes = {
  onCancel: PropTypes.func.isRequired,
};
export default ExpenseForm;
