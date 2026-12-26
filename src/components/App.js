import React from 'react';
import {
  BrowserRouter as Router, Switch, Route, Redirect,
} from 'react-router-dom';
import './App.css';
import NavigationBar from './Navbar';
import Home from './Expenses/Home';
import TrackerExpense from './Tracker';

import Registration from '../containers/auth/Registration';
import Login from '../containers/auth/Login';
import { useGetLoginUserInfoQuery } from '../features/user/statusSlice';

const App = () => {
  const { data, isLoading } = useGetLoginUserInfoQuery();
  const isAuth = !!data?.logged_in;
  return (
    <div className="App">
      <Router>
        <NavigationBar />
        <Switch>
          {isAuth || isLoading ? (
            <Route exact path="/home" component={Home} />
          ) : (
            <Redirect exact from="/home" to="/login" />
          )}
          <Route exact path="/" component={TrackerExpense} />
          <Route exact path="/register" component={Registration} />
          <Route exact path="/login" component={Login} />
        </Switch>
      </Router>
    </div>
  );
};
export default App;
