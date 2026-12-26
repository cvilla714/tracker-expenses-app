import { useState } from 'react';

const useForm = (initialState) => {
  const [form, setForm] = useState(initialState);

  const handleChange = ({ target }) => {
    setForm((prevState) => ({ ...prevState, [target.name]: target.value }));
  };

  const clearForm = () => {
    setForm(initialState);
  };

  return { form, handleChange, clearForm };
};

export default useForm;
