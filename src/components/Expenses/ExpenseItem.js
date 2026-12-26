import React, { useState } from 'react';
import './Expenseitem.css';
import { Button, Modal, Form } from 'react-bootstrap';
import { FaEdit, FaTrash } from 'react-icons/fa';
import PropTypes from 'prop-types';
import Card from '../Ui/Card';
import ExpenseDate from './ExpenseDate';
import useForm from '../Hooks/useForm';
import Alert from '../../containers/auth/Alert';
import {
  useUpdateExpensesMutation,
  useDeleteExpenseMutation,
  errorMessages,
} from '../../features/user/statusSlice';
import { FIRST_DATE, lastDate } from '../../dates';

const ExpenseItem = ({
  date, title, amount, id,
}) => {
  const { form, handleChange, clearForm } = useForm({ title, amount, date });
  const [updateExpenses, { error }] = useUpdateExpensesMutation();
  const [deleteExpense] = useDeleteExpenseMutation();

  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);

  const handleShow = () => {
    clearForm(); // Start from the saved values
    setShow(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await updateExpenses({ id, ...form });
    if (!result.error) handleClose();
  };

  return (
    <li>
      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Update Expense Information</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            {error && <Alert messages={errorMessages(error)} />}
            <Form.Group className="mb-3" controlId={`title-${id}`}>
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter Expense"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId={`amount-${id}`}>
              <Form.Label>Amount</Form.Label>
              <Form.Control
                type="number"
                min="0.01"
                step="0.01"
                name="amount"
                value={form.amount}
                onChange={handleChange}
                placeholder="Enter Amount"
                required
              />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId={`date-${id}`}
            >
              <Form.Label>Date</Form.Label>
              <Form.Control
                type="date"
                min={FIRST_DATE}
                max={lastDate()}
                name="date"
                value={form.date}
                onChange={handleChange}
                placeholder="Select Date"
                required
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
            <Button variant="primary" type="submit">
              Save Changes
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
      <Card className="expense-item">
        <ExpenseDate date={date} />
        <div className="expense-item__description">
          <h2>{title}</h2>
          <div className="expense-item__price">{amount.toFixed(2)}</div>
          <Button aria-label={`Edit ${title}`} variant="primary" onClick={handleShow}>
            <FaEdit />
          </Button>
          <Button aria-label={`Delete ${title}`} variant="primary" onClick={() => deleteExpense(id)}>
            <FaTrash />
          </Button>
        </div>
      </Card>
    </li>
  );
};

ExpenseItem.propTypes = {
  date: PropTypes.string.isRequired,
  id: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  amount: PropTypes.number.isRequired,
};
export default ExpenseItem;
