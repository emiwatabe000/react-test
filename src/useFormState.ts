import { useState } from "react"

type FormState = {
  name: string;
  email:string;
  age:number;
}

export const useFormState = (initialState: FormState) => {
  const [formState, setFormState] = useState(initialState);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormState({
      ...formState,
      [event.target.name]: event.target.value,
    });
  };

  const resetFormState = () => {
    setFormState(initialState);
  };

  return {formState, handleChange, resetFormState};
}