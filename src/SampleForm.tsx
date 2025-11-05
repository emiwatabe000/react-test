import { useFormState } from "./useFormState";

export const SampleForm = () => {
  const { formState, handleChange, resetFormState } = useFormState({
    name: '',
    email: '',
    age: 0,
  });
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    resetFormState();
  };
  return (
    <form onSubmit={handleSubmit}>
      <label>
        Name:
        <input
          type="text"
          name="name"
          value={formState.name}
          onChange={(e) => handleChange(e)}
        />
      </label>
      <br />
      <label>
        Email:
        <input
          type="email"
          name="email"
          value={formState.email}
          onChange={(e) => handleChange(e)}
        />
      </label>
      <br />
      <label>
        Age:
        <input
          type="number"
          name="age"
          value={formState.age}
          onChange={(e) => handleChange(e)}
        />
      </label>
      <br />
      <button type="submit">Submit</button>
    </form>
  );
}