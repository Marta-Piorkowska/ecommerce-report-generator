import { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
   const [user, setUser] = useState(null);
   const [loadingAuth, setLoadingAuth] = useState(true);

   useEffect(() => {
      const token = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');

      if (token && storedUser) {
         setUser(JSON.parse(storedUser));
      }

      setLoadingAuth(false);
   }, []);

   const login = ({ loggedUser }) => {
      setUser(loggedUser.user);
      localStorage.setItem('token', loggedUser.token);
      localStorage.setItem('user', JSON.stringify(loggedUser.user));

      const expireAt = new Date().getTime() + 60 * 60 * 1000;
      localStorage.setItem('token_expire', expireAt);
   };

   const logout = () => {
      setUser(null);
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('token_expire');
   };

   return (
      <AuthContext.Provider value={{ user, login, logout, loadingAuth }}>
         {children}
      </AuthContext.Provider>
   );
};

export const useAuth = () => useContext(AuthContext);
