import { createContext, useContext } from "react";

export type User = {
  name: string;
  age: number;
};

const UserContext = createContext<User | null>(null);

export const useUser = (): User => {
  const context = useContext(UserContext);
  if(!context){
    throw new Error("エラー！");
  }
  return context;
};

export default UserContext;