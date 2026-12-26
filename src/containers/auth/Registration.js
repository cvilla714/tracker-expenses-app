/* eslint-disable no-nested-ternary */
import React from 'react';
import { Form, Button } from 'react-bootstrap';
import {
  useRegisterUserMutation,
  useGetLoginUserInfoQuery,
  errorMessages,
} from '../../features/user/statusSlice';
import useForm from '../../components/Hooks/useForm';
import Home from '../../components/Expenses/Home';
import SuccessRegistration from './AlertRegistrationInfo';
import Alert from './Alert';
import RegistrationAlert from './AlertRegistration';
import './Registration.css';

const Registration = () => {
  const { form, handleChange, clearForm } = useForm({
    name: '',
    email: '',
    password: '',
    password_confirmation: '',
  });

  const [registerUser, { error: registrationError }] = useRegisterUserMutation();
  const { data, error, isLoading } = useGetLoginUserInfoQuery();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const useDataRegistration = {
      user: {
        name: form.name,
        email: form.email,
        password: form.password,
        password_confirmation: form.password_confirmation,
      },
    };
    const result = await registerUser(useDataRegistration);
    if (result.data) clearForm();
  };

  return (
    <div className="container mt-custom">
      {error ? (
        <Alert messages={errorMessages(error)} />
      ) : isLoading ? (
        <>Loading...</>
      ) : data.logged_in ? (
        <>
          <SuccessRegistration />
          <Home />
        </>
      ) : (
        <>
          {registrationError ? (
            <Alert messages={errorMessages(registrationError)} />
          ) : (
            <RegistrationAlert />
          )}
          <Form onSubmit={handleSubmit}>
            <Form.Group controlId="formBasicName">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                placeholder="Name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group controlId="formBasicEmail">
              <Form.Label>Email address</Form.Label>
              <Form.Control
                type="email"
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group controlId="formBasicPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                placeholder="Password (at least 8 characters)"
                minLength={8}
                value={form.password}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Form.Group controlId="formBasicPasswordConfirmation">
              <Form.Label>Password Confirmation</Form.Label>
              <Form.Control
                type="password"
                name="password_confirmation"
                placeholder="Confirm Password"
                value={form.password_confirmation}
                onChange={handleChange}
                required
              />
            </Form.Group>
            <Button className="mt-5" type="submit">
              Register
            </Button>
          </Form>
        </>
      )}
    </div>
  );
};

export default Registration;
