import React, { createContext, useContext, useState, useEffect } from "react";

// --- SIMULATED DATABASE LOGIC (LocalStorage as DB) ---

const registerUser = (user) => {
  if (!user.username || !user.email || !user.password) {
    throw new Error("All fields are required for registration.");
  }

  const existingUsers = JSON.parse(localStorage.getItem("app_users") || "[]");

  const userExists = existingUsers.some(u => u.email === user.email || u.username === user.username);
  if (userExists) {
    throw new Error("User already exists with this email or username.");
  }

  const newUser = { id: Date.now(), ...user };
  existingUsers.push(newUser);
  
  localStorage.setItem("app_users", JSON.stringify(existingUsers));
  
  return newUser;
};

const authenticateUser = (username, password) => {
  if (!username || !password) {
    throw new Error("Username and password are required.");
  }

  const users = JSON.parse(localStorage.getItem("app_users") || "[]");

  const user = users.find(u => u.username === username && u.password === password);
  
  return user || null; 
};

// -------------------------------------------------------------

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 1. Session Restore
  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser_session");
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        if (userData && userData.username) {
          setCurrentUser(userData);
        }
      } catch (error) {
        localStorage.removeItem("currentUser_session");
      }
    }
    setLoading(false);
  }, []);

  // 2. Login Logic
  const login = (username, password) => {
    if (!username || !password) {
      return { success: false, error: "Please enter both username and password." };
    }

    try {
      const user = authenticateUser(username, password);
      
      if (user) {
        setCurrentUser(user);
        localStorage.setItem("currentUser_session", JSON.stringify(user));
        return { success: true, user };
      } else {
        return { success: false, error: "Invalid credentials. Please register first." };
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  // 3. Register Logic (UPDATED: NO AUTO-LOGIN)
  const register = (username, email, password) => {
    if (!username || !email || !password) {
      return { success: false, error: "All fields are required." };
    }

    try {
      const newUser = registerUser({ username, email, password });
      
      if (newUser) {
        // Humne yahan se setCurrentUser aur session saving hata di hai
        // Taake user register hone ke baad foran login na ho jaye
        return { success: true, user: newUser };
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  // 4. Logout Logic
  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("currentUser_session");
  };

  const value = {
    currentUser,
    login,
    register,
    logout,
    isAuthenticated: !!currentUser,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;