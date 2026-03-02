import React, { useState, useEffect } from 'react';
import axios from 'axios'
import './styling/Portfolio-Configuration.css';

const PortfolioConfiguration = () => {
  const token = localStorage.getItem('token');
  const headers = {};
  if (token) {
      headers['Authorization'] = `Bearer ${token}`;
  }

  const USER_URL = '/api/users';
  const PORTFOLIO_URL = '/api/portfolios';

  const [user, setUser] = useState({});
  const [portfolio, setPortfolio] = useState({
    name: '',
    studentId: '',
    currentSchoolYear: '',
    languagesSpoken: '',
    email: '',
    phoneNumber: '',
    kakaoId: '',
    major: '',
    specializeInterest: '',
    averageGpa: '',
    skillsExpertise: '',
    achievements: '',
    experiences: '',
    personalStatement: '',
  })

  useEffect(() => {
    const controller = new AbortController();
    const fetchUser = async () => {
      try {
          const response = await axios.get(`${USER_URL}/me`, {
              signal: controller.signal,
              headers: headers,
          });
          setUser(response.data.user);
      } catch (error) {
          if (axios.isCancel(error)) {
              console.error(`Fetch user request cancelled`);
          }
          else {
              console.error(`Error getting user:` , error);
          }
      }
    };

    fetchUser();

    return () => {
      controller.abort();
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const fetchPortfolio = async (studentId) => {
      axios.get(`${PORTFOLIO_URL}/${studentId}`, {
        signal: controller.signal,
        headers: headers,
      })
      .then(response => {
        setPortfolio(response.data.portfolio);
      })
      .catch(error => {
        if (axios.isCancel(error)) {
          console.error(`Fetch user request cancelled`);
        }
        else {
          console.error(`Error getting user:` , error);
        }
      });
    };

    fetchPortfolio(user.userId);
    setPortfolio(prevState => ({
      ...prevState,
      studentId: user.userId,
    }))

    return () => {
      controller.abort();
    };
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPortfolio(prevState => ({ ...prevState, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationError = validateInput();
    if (validationError) {
      alert(validationError);
      return;
    }
  
    // Always use the fixedPortfolioId for create/update
    axios.put(`${PORTFOLIO_URL}`, portfolio, {
        headers: headers,
      })
      .then(response => {
        console.log('Portfolio updated:', response.data.portfolio);
        alert('Portfolio updated successfully!');
      })
      .catch(error => {
        console.error('Error updating portfolio:', error);
        alert('Failed to update portfolio: ' + error.message);
      });
  }

  const validateInput = () => {
    const { name, studentId, currentSchoolYear, languagesSpoken, email, phoneNumber, major, specializeInterest, averageGpa, skillsExpertise, personalStatement } = portfolio;
    if (!name || !studentId || !currentSchoolYear || !languagesSpoken || !email || !phoneNumber || !major || !specializeInterest || !averageGpa || !skillsExpertise || !personalStatement) {
      return 'All fields except achievements and, experience are required';
    }

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(email)) {
      return 'Invalid email format.';
    }

    const phonePattern = /^[0-9]+$/;
    if (!phonePattern.test(phoneNumber)) {
      return 'Phone number should contain only digits.';
    }

    if (isNaN(averageGpa) || averageGpa < 0 || averageGpa > 4.5) {
      return 'GPA should be a number between 0 and 4.5';
    }

    return null
  }

  return(
    <>
    <div className = 'forceCenter'>
    <div className='Portfolio-Configuration-body'>
      <div className="Portfolio-Configuration-container">
        <h1 className="pc-h1">Portfolio Configuration</h1>
        <p className="margin-bot-extra">When you apply for labs, this portfolio will be sent to the professor. Make sure to fill it properly as it is only changeable here.</p>
        
        <div className="Portfolio-Configuration-section">
          <h2 className='Portfolio-Configuration-h2'>Introduction</h2>
          <div className="Portfolio-Configuration-form-group">
            <label className='Portfolio-Configuration-label'>Name</label>
            <input 
                  type="text" 
                  name="name" 
                  value={portfolio.name} 
                  onChange={handleChange} 
                  placeholder="Full Name" 
                />
          </div>
          <div className="Portfolio-Configuration-form-group">
            <label className='Portfolio-Configuration-label'>Student ID</label>
            <input 
                  type="text" 
                  name="studentId" 
                  value={portfolio.studentId} 
                  onChange={handleChange} 
                  placeholder="Student ID" 
                  disabled
                />
          </div>
          <div className="Portfolio-Configuration-form-group">
            <label className='Portfolio-Configuration-label'>Current School Year</label>
            <select                   name="currentSchoolYear" 
                  value={portfolio.currentSchoolYear} 
                  onChange={handleChange}>
              <option>--Current School Year--</option>
              <option>Year 1 Semester 1</option>
              <option>Year 1 Semester 2</option>
              <option>Year 2 Semester 1</option>
              <option>Year 2 Semester 2</option>
              <option>Year 3 Semester 1</option>
              <option>Year 3 Semester 2</option>
              <option>Year 4 Semester 1</option>
              <option>Year 4 Semester 2</option>
            </select>
            <p>If on holiday, select the next school semester</p>
          </div>
          <div className="Portfolio-Configuration-form-group">
            <label className='Portfolio-Configuration-label'>Languages Spoken</label>
            <input 
                  type="text" 
                  name="languagesSpoken" 
                  value={portfolio.languagesSpoken} 
                  onChange={handleChange} 
                  placeholder="Languages" 
                />
          </div>
        </div>
    
        <div className="Portfolio-Configuration-section">
          <h2>Contact Information</h2>
          <div className="Portfolio-Configuration-form-group">
            <label className='Portfolio-Configuration-label'>Email</label>
            <input 
                  type="email" 
                  name="email" 
                  value={portfolio.email} 
                  onChange={handleChange} 
                  placeholder="Email" 
                />
            </div>
          <div className="Portfolio-Configuration-form-group">
            <label className='Portfolio-Configuration-label'>Phone Number</label>
            <input 
                  type="tel" 
                  name="phoneNumber" 
                  value={portfolio.phoneNumber} 
                  onChange={handleChange} 
                  placeholder="Phone Number" 
                />
          </div>
          <div className="Portfolio-Configuration-form-group">
            <label className='Portfolio-Configuration-label'>KakaoID (optional)</label>
            <input 
                  type="text" 
                  name="kakaoId" 
                  value={portfolio.kakaoId} 
                  onChange={handleChange} 
                  placeholder="KakaoID" 
                />
          </div>
        </div>
    
        <div className="Portfolio-Configuration-section">
          <h2>Education & Skills</h2>
          <div className="Portfolio-Configuration-form-group">
            <label className='Portfolio-Configuration-label'>Major</label>
            <input 
                  type="text" 
                  name="major" 
                  value={portfolio.major} 
                  onChange={handleChange} 
                  placeholder="Major" 
                />
            </div>
          <div className="Portfolio-Configuration-form-group">
            <label className='Portfolio-Configuration-label'>Specialize / Interest</label>
            <input 
                  type="text" 
                  name="specializeInterest" 
                  value={portfolio.specializeInterest} 
                  onChange={handleChange} 
                  placeholder="Specialize/Interest" 
                />
          </div>
          <div className="Portfolio-Configuration-form-group">
            <label className='Portfolio-Configuration-label'>Average GPA</label>
            <input 
                  type="number" 
                  name="averageGpa" 
                  value={portfolio.averageGpa} 
                  onChange={handleChange} 
                  placeholder="GPA" 
                />
            </div>
          <div className="Portfolio-Configuration-form-group">
            <label className='Portfolio-Configuration-label'>Skills & Expertise</label>
            <textarea 
                  className='Portfolio-Configuration-textarea' 
                  name="skillsExpertise" 
                  value={portfolio.skillsExpertise} 
                  onChange={handleChange} 
                  placeholder='Skills & Expertise'
                ></textarea>
          </div>
        </div>
    
        <div className="Portfolio-Configuration-section">
          <h2 className='Portfolio-Configuration-h2'>Achievements & Experience</h2>
          <div className="Portfolio-Configuration-form-group">
            <label className='Portfolio-Configuration-label'>Achievements (optional)</label>
            <input 
                  type="text" 
                  name="achievements" 
                  value={portfolio.achievements} 
                  onChange={handleChange} 
                  placeholder="Achievements" 
                />
          </div>
          <div className="Portfolio-Configuration-form-group">
            <div className="Portfolio-Configuration-form-group">
              <label className='Portfolio-Configuration-label'>Experiences (optional)</label>
              <input 
                      type="text" 
                      name="experiences" 
                      value={portfolio.experiences} 
                      onChange={handleChange} 
                      placeholder="Experiences" 
                    />
            </div>
          </div>
        </div>
    
        <div className="Portfolio-Configuration-section">
          <h2 className='Portfolio-Configuration-h2'>Personal Statement</h2>
          <div className="Portfolio-Configuration-form-group">
          <textarea 
                  className='Portfolio-Configuration-textarea' 
                  name="personalStatement" 
                  value={portfolio.personalStatement} 
                  onChange={handleChange} 
                  placeholder="Personal Statement"
                ></textarea>
          </div>
        </div>
    
        <button className="Portfolio-Configuration-save-btn" type="submit"  onClick={handleSubmit}>Save Portfolio Changes</button>

      </div>
    </div>
    </div>
    </>
  )
}
export default PortfolioConfiguration;