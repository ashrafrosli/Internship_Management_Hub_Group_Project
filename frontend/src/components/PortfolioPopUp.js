import './styling/PortfolioPopUp.css';
import {formatDate} from '../utils/FormatDate';
import React from 'react';

const PortfolioPopUp = ({portfolio, isVisible, closeFunction}) => {

  // const UPLOADS_URL = '/api/uploads';
  // const [currentFile, setCurrentFile] = useState(null);

  return (
    <div className = {`PortfolioOverlay ${isVisible ? 'visible' : 'hidden'}`} id = "portfolioOverlay">
      <div className = "PopUp" id = "popup">
        <button className = "PopUpExitButton"
                id = "popUpExitButton"
                onClick = {() => closeFunction()}
                >
          X
        </button>
        <div className = "PortfolioWrapper">
          <div className = 'PortfolioDetails'>
            <div className = 'PortfolioTable'>
              <label>Name</label>
              <span>{portfolio.name}</span>
              <label>Student ID</label>
              <span>{portfolio.studentId}</span>
              <label>Current School Year</label>
              <span>{portfolio.currentSchoolYear}</span>
              <label>Languages Spoken</label>
              <span>{portfolio.languagesSpoken}</span>
              <label>Email</label>
              <span>{portfolio.email}</span>
              <label>Phone Number</label>
              <span>{portfolio.phoneNumber}</span>
              <label>Kakao ID</label>
              <span>{portfolio.kakaoId}</span>
              <label>Major</label>
              <span>{portfolio.major}</span>
              <label>Specialization / Interest</label>
              <span>{portfolio.specializeInterest}</span>
              <label>Average GPA</label>
              <span>{portfolio.averageGpa}</span>
              <label>Skills & Expertise</label>
              <p>{portfolio.skillsExpertise}</p>
              <label>Achievements</label>
              <p>{portfolio.achievements}</p>
              <label>Experiences</label>
              <span>{portfolio.experiences}</span>
              <label>Personal Statement</label>
              <p>{portfolio.personalStatement}</p>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default PortfolioPopUp;

