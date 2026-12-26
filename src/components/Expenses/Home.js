import React from 'react';
import Expenses from './Expenses';
import NewExpense from '../NewExpense/NewExpense';

const Home = () => (
  <div>
    <NewExpense />
    <Expenses />
  </div>
);

export default Home;
