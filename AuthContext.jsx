import { createContext, useState } from "react";

export const AuthContext = createContext();

function Auth({ children }) {
  const [user, setUser] = useState(null);

   function login(userData) {
  setUser(userData);
}

function logout() {
  setUser(null);  // clears user from context
}

return (
  
  <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export default Auth;