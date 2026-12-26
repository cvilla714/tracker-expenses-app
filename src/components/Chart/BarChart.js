import React from 'react';
import { Bar } from 'react-chartjs-2';
import PropTypes from 'prop-types';

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December',
];

export const totalPerMonth = (expenses) => {
  const totals = MONTHS.map(() => 0);
  expenses.forEach(({ date, amount }) => {
    totals[Number(date.slice(5, 7)) - 1] += amount;
  });
  return totals;
};

const BarChart = ({ expenses }) => (
  <Bar
    data={{
      labels: MONTHS,
      datasets: [
        {
          label: 'Total Expenses Per Month',
          data: totalPerMonth(expenses),
          backgroundColor: ['yellow', 'blue', 'green', 'brown', 'orange', 'red'],
          maxBarThickness: 150,
        },
      ],
    }}
  />
);

BarChart.propTypes = {
  expenses: PropTypes.arrayOf(
    PropTypes.shape({
      date: PropTypes.string.isRequired,
      amount: PropTypes.number.isRequired,
    }),
  ).isRequired,
};

export default BarChart;
