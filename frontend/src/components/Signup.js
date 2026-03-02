import React, { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './styling/Signup.css';

const validateInput = (user) => {
  const { userId, email, password, type, securityQuestion, securityAnswer } = user;
  
  if (!userId || !email || !password || !type || !securityQuestion || !securityAnswer) {
    return 'All fields are required';
  }

  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailPattern.test(email)) {
    return 'Invalid email format';
  }

  if (password.length < 6) {
    return 'Password should be at least 6 characters long';
  }

  return null;
};

const Signup = () => {
  const USER_URL = '/api/users';

  const initialState = {
    userId: '',
    email: '',
    password: '',
    type: '',
    securityQuestion: '',
    securityAnswer: '',
  };

  const [user, setUser] = useState(initialState);

  const handleChange = (e) => {
    const {name, value} = e.target;
    setUser(prevState => ({
      ...prevState, [name]: value
    }));
  }

  const getIDLabel = () => {
    return user.type === 'professor' ? 'Professor ID:' : 'Student ID:';
  }

  const getIDPlaceholder = () => {
    return user.type === 'professor' ? 'Enter your professor ID:' : 'Enter your student ID';
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationError = validateInput(user);
    if (validationError) {
      alert(validationError);
      return;
    }

    try {
      const response = await axios.post(`${USER_URL}/signup`, user);
      alert(response.data.message);
      setUser(initialState);
    } catch (error) {
      console.error('Error signing up: ', error);
      alert('Failed to sign up: ' + error.message);
    }
  }

  return (
    <>
  <head>
    <meta charset="UTF-8"/>
    <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
    <title>Sign Up</title>
    <link rel="stylesheet" href="style.css"/>
  </head>
  <div className='Signup-student-wrapper' >
  <body className='Signup-student-body'>
    <div className="Signup-student-container">
      <h1 className='Signup-student-h1'>Sign Up</h1>
      <form onSubmit={handleSubmit}>
        <label for="type"></label>
        <select 
          className='Signup-student-select' 
          name="type" 
          id="type" 
          onChange = {handleChange} 
          value = {user.type}>
          <option value="" disabled>Select account type</option>  
          <option value="student">Student</option>
          <option value="professor">Professor</option>
        </select>

        <label htmlFor="email">Email:</label>
        <input
          type="email"
          name="email"
          id="email"
          placeholder="Enter your email"
          value={user.email}
          onChange={handleChange}
        />

        <label htmlFor="userId">{getIDLabel()}</label>
        <input
          type="text"
          name="userId"
          id="userId"
          placeholder={getIDPlaceholder()}
          value={user.userId}
          onChange={handleChange}
        />

        <label htmlFor="password">Password:</label>
        <input
          type="password"
          name="password"
          id="password"
          placeholder="Enter your password"
          value={user.password}
          onChange={handleChange}
        />

        <label htmlFor="securityQuestion">Security Question:</label>
        <select
          className='Signup-student-select' 
          name="securityQuestion" 
          id="securityQuestion" 
          onChange={handleChange} 
          value={user.securityQuestion}>
          <option value="" disabled>Select a security question</option>
          <option value="What is your favorite color?">What is your favorite color?</option>
          <option value="What is your pet's name?">What is your pet's name?</option>
          <option value="What is your mother's maiden name?">What is your mother's maiden name?</option>
          <option value="What is your favorite book?">What is your favorite book?</option>
          <option value="What was the name of your first school?">What was the name of your first school?</option>
        </select>

        <label htmlFor="securityAnswer">Answer:</label>
        <input
          type="text"
          name="securityAnswer"
          id="securityAnswer"
          placeholder="Enter your answer"
          value={user.securityAnswer}
          onChange={handleChange}
        />

        <center><button className='Signup-student-button' type="submit">Create Account</button></center>
      </form>
      <center><p className='Signup-student-p'>Already have an account? <Link className='Signup-student-a' to="/login">Sign In</Link></p></center>
    </div>
  </body>
  </div>
</> 
  )
}

export default Signup;