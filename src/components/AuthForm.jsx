import React, { useState } from 'react';
import { FaFacebookF, FaGoogle, FaLinkedinIn, FaPinterestP } from 'react-icons/fa';
import { useAuth } from '../contexts/AuthContext'; 
import './AuthForm.css';

const AuthForm = () => {
  const [isRightPanelActive, setIsRightPanelActive] = useState(false);
  const { login, register } = useAuth(); 

  // State for Login
  const [loginUser, setLoginUser] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginError, setLoginError] = useState("");

  // State for Register
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPass, setRegPass] = useState("");
  const [regError, setRegError] = useState("");

  // Handle Login
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");

    const result = login(loginUser, loginPass);
    if (result.success) {
      console.log("Logged in successfully!");
      // Yahan aap redirect logic daal sakte hain agar App.jsx handle nahi kar raha
    } else {
      setLoginError(result.error);
    }
  };

  // Handle Register
  const handleRegister = async (e) => {
    e.preventDefault();
    setRegError("");
    
    if(!regName || !regEmail || !regPass) {
        setRegError("All fields are required");
        return;
    }

    const result = register(regName, regEmail, regPass);
    if (result.success) {
      // 1. User ko batao ke registration ho gayi hai
      alert("Registration Successful! Now please Sign In with your details.");
      
      // 2. Form ko slide karke Sign In par le jao
      setIsRightPanelActive(false); 
      
      // 3. Register fields clear karo
      setRegName("");
      setRegEmail("");
      setRegPass("");

      // 4. Optionally login field mein username pehle se bhar do taake user ko asani ho
      setLoginUser(regName);
    } else {
      setRegError(result.error);
    }
  };

  return (
    <div className={`container ${isRightPanelActive ? "right-panel-active" : ""}`} id="container">
      
      {/* --- Registration Form (Left Side when active) --- */}
      <div className="form-container sign-up-container">
        <form onSubmit={handleRegister}>
          <h1>Create Account</h1>
          <div className="social-container">
            <a href="#" className="social"><FaGoogle /></a>
            <a href="#" className="social"><FaFacebookF /></a>
            <a href="#" className="social"><FaLinkedinIn /></a>
            <a href="#" className="social"><FaPinterestP /></a>
          </div>
          <span>or use your email for registration</span>
          
          <input 
            type="text" placeholder="Username" 
            value={regName} onChange={(e) => setRegName(e.target.value)} 
          />
          <input 
            type="email" placeholder="Email" 
            value={regEmail} onChange={(e) => setRegEmail(e.target.value)} 
          />
          <input 
            type="password" placeholder="Password" 
            value={regPass} onChange={(e) => setRegPass(e.target.value)} 
          />
          
          {regError && <p className="error-message" style={{color: 'red', fontSize: '12px'}}>{regError}</p>}
          <button type="submit">Sign Up</button>
        </form>
      </div>

      {/* --- Login Form (Right Side when active) --- */}
      <div className="form-container sign-in-container">
        <form onSubmit={handleLogin}>
          <h1>Sign in</h1>
          <div className="social-container">
            <a href="#" className="social"><FaGoogle /></a>
            <a href="#" className="social"><FaFacebookF /></a>
            <a href="#" className="social"><FaLinkedinIn /></a>
            <a href="#" className="social"><FaPinterestP /></a>
          </div>
          <span>or use your account</span>
          
          <input 
            type="text" placeholder="Username" 
            value={loginUser} onChange={(e) => setLoginUser(e.target.value)} 
          />
          <input 
            type="password" placeholder="Password" 
            value={loginPass} onChange={(e) => setLoginPass(e.target.value)} 
          />
          
          {loginError && <p className="error-message" style={{color: 'red', fontSize: '12px'}}>{loginError}</p>}
          <a href="#" className="forgot">Forgot your password?</a>
          <button type="submit">Sign In</button>
        </form>
      </div>

      {/* --- Overlay (The Sliding Background) --- */}
      <div className="overlay-container">
        <div className="overlay">
          <div className="overlay-panel overlay-left">
            <h1>Welcome Back!</h1>
            <p>To keep connected with us please login with your personal info</p>
            <button className="ghost" onClick={() => setIsRightPanelActive(false)}>Sign In</button>
          </div>
          <div className="overlay-panel overlay-right">
            <h1>Hello, Friend!</h1>
            <p>Enter your personal details and start journey with us</p>
            <button className="ghost" onClick={() => setIsRightPanelActive(true)}>Sign Up</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;