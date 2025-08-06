import { createContext, useContext, useState, ReactNode } from "react";

// 1. Define the "shape" of the context data
interface CountContextProps {
  count: number;
  increment: () => void;
  decrement: () => void;
}

// 2. Create the context with an initial value of undefined
export const CountContext = createContext<CountContextProps | undefined>(undefined);

// 3. Create the Provider component
export const CountProvider = ({ children }: { children: ReactNode }) => {
  // The actual state is managed here, just like in useState
  const [count, setCount] = useState<number>(0);

  const increment = () => setCount((prevCount) => prevCount + 1);
  const decrement = () => setCount((prevCount) => (prevCount > 0 ? prevCount - 1 : 0));

  // The value prop passes down the state and the functions to update it
  return (
    <CountContext.Provider value={{ count, increment, decrement }}>
      {children}
    </CountContext.Provider>
  );
};

// 4. Create a custom hook for easy consumption of the context
export const useCount = () => {
  const context = useContext(CountContext);
  if (!context) {
    throw new Error("useCount must be used within a CountProvider");
  }
  return context;
};