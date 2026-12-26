import React from 'react';
import { Alert } from 'react-bootstrap';
import PropTypes from 'prop-types';

const AlertError = ({ messages }) => (
  <Alert variant="warning">
    {messages.map((message) => (
      <div key={message}>{message}</div>
    ))}
  </Alert>
);

AlertError.propTypes = {
  messages: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default AlertError;
