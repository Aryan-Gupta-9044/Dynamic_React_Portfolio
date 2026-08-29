import { createContext, useContext, useState } from "react";

const RoleContext = createContext(null);

export function RoleProvider({ children }) {
  const [activeRole, setActiveRole] = useState(null); // null = no filter/highlight
  const toggleRole = (id) => setActiveRole((r) => (r === id ? null : id));

  return (
    <RoleContext.Provider value={{ activeRole, setActiveRole, toggleRole }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be used within RoleProvider");
  return ctx;
}
