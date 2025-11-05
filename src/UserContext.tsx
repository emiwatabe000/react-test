import { createContext, useContext } from "react";


export type User = {
  name: string;
  age: number;
};

export type UserContextType = {
  user: User;
  setUser: (value: User) => void;
};

const UserContext = createContext<UserContextType | null>(null);
export default UserContext;