import React from 'react';
import { connect } from 'react-redux';
import { Link, Route, Routes } from 'react-router-dom';
import { currentLinkAction } from '../actions';

import './styling/header.css';

import bell from '../icons/bell.png';
import briefcase from '../icons/briefcase.png';
import document from '../icons/document.png';
import home from '../icons/home.png';
import mail from '../icons/mail.png';
import monitor from '../icons/monitor.png';
import person from '../icons/person.png';
import search from '../icons/search.png';


// Portfolio Config
import PortfolioConfiguration from './Portfolio-Configuration';

// Student Search Labs
import SearchLabs from './LabSearch';

// Student Report Submission
import StudentReportSubmission from './StudentReportSubmission';

// Mail
import Mail from './Mail';

// Student Application List
import StudentAppList from './StudentApplicationList';

// Student Profile
import StudentProfile from './StudentProfile';

// Student Dashboard
import StudentDashboard from './StudentDashboard';

class StudentHeader extends React.Component {

  state = {
    profilePicUrl: ''  // Ensure this is correctly initialized
  };
  
  fetchUserProfile = () => {
    const token = localStorage.getItem('token');
    const headers = { 'Authorization': `Bearer ${token}` };
    fetch('/api/users/me', { headers })
        .then(response => response.json())
        .then(data => {
            const profilePicId = data.user.profile_pic;
            if (profilePicId) {
                fetch(`/api/uploads/pictures/${profilePicId}`, { headers })
                    .then(imageResponse => imageResponse.json())
                    .then(imageData => {
                        if (imageData && imageData.picture) {
                            this.setState({ profilePicUrl: imageData.picture });
                        }
                    })
                    .catch(error => console.error('Error fetching image:', error));
            }
        })
        .catch(error => console.error('Error fetching user profile:', error));
};

  

  // (prefix with Student on everything) Profile, Mail, Search Labs, Application List, Portfolio Configuration, Dashboard, Report Submission

  componentDidMount(){
    this.fetchUserProfile();
    if (window.location.href === 'http://localhost:3000/student-profile'){
      this.props.currentLinkAction('student-profile')
    } else if (window.location.href === 'http://localhost:3000/student-mail'){
      this.props.currentLinkAction('student-mail')
    } else if (window.location.href === 'http://localhost:3000/student-searchLabs') {
      this.props.currentLinkAction('student-searchLabs')
    } else if (window.location.href === 'http://localhost:3000/student-appList') {
      this.props.currentLinkAction('student-appList')
    } else if (window.location.href === 'http://localhost:3000/student-portfolioConfig') {
      this.props.currentLinkAction('student-portfolioConfig')
    } else if (window.location.href === 'htpp://localhost:3000/student-dashboard') {
      this.props.currentLinkAction('student-dashboard')
    } else if (window.location.href === 'http://localhost:3000/student-reportSubmission') {
      this.props.currentLinkAction('student-reportSubmission')
    }
  }

  updatePLinkState = () => {
    this.props.currentLinkAction('student-profile');
  }

  updateMLinkState = () => {
    this.props.currentLinkAction('student-mail');
  }

  updateSLLinkState = () => {
    this.props.currentLinkAction('student-searchLabs');
  }

  updateALLinkState = () => {
    this.props.currentLinkAction('student-appList');
  }

  updatePCLinkState = () => {
    this.props.currentLinkAction('student-portfolioConfig');
  }

  updateDLinkState = () => {
    this.props.currentLinkAction('student-dashboard');
  }

  updateRSLinkState = () => {
    this.props.currentLinkAction('student-reportSubmission');
  }

  getTitle = () => {
    const { currentLinkState } = this.props;
    switch (currentLinkState) {
      case 'student-profile':
        return 'Profile';
      case 'student-mail':
        return 'Mail';
      case 'student-searchLabs':
        return 'Search Labs';
      case 'student-appList':
        return 'Application List';
      case 'student-portfolioConfig':
        return 'Portfolio Configuration';
      case 'student-dashboard':
        return 'Dashboard';
      case 'student-reportSubmission':
        return 'Report Submission';
      default:
        return 'Dashboard';
    }
  }

  render(){
    return(
      // <Router>
        <div className="header-wrapper">
          <div className="topbar">

            <div className="left-topbar">
              <Link to="student-profile" id="student-profile" onClick = {this.updatePLinkState} className="profilePictureIcon">
              <img src={this.state.profilePicUrl || person} alt="Profile" className="icon-st personIcon icon-ltb profilePictureIcon"/>
              </Link>

              <Link to = "student-mail" id="student-mail" onClick = {this.updateMLinkState}>
                <img className="icon-st mailIcon icon-ltb" src={mail}/>
              </Link>

            </div>

            <div className="right-topbar">
              <p className="rtb-title">
                {this.getTitle()}
              </p>
            </div>

          </div>
          
          <div className="bottomContent">

            <div className="sidebar">
              <div className="labSearchingList">
                <div className="header-l">
                  Lab Searching
                </div>

                <Link to="/student-searchLabs" id="student-searchLabs" onClick = {this.updateSLLinkState} className="subtopic">
                  <img className="icon-st" src={search}/>
                  <p className="title-st">
                    SEARCH LABS
                  </p>
                </Link>

                <Link to="/student-appList" id="student-appList" onClick = {this.updateALLinkState} className="subtopic">
                  <img className="icon-st" src={monitor}/>
                  <p className="title-st">
                    APPLIC LIST
                  </p>
                </Link>

                <Link to="/student-portfolioConfig" id="student-portfolioConfig" onClick = {this.updatePCLinkState} className="subtopic">
                  <img className="icon-st" src={briefcase}/>
                  <p className="title-st">
                    PORTFOLIO CONFIG
                  </p>
                </Link>

              </div>

              <div className="labManagementList">
                <div className="header-l">
                  Lab Management
                </div>

                <Link to="/student-dashboard" id="student-dashboard" onClick = {this.updateDLinkState} className="subtopic">
                  <img className="icon-st" src={home}/>
                  <p className="title-st">
                    DASHBOARD
                  </p>
                </Link>

                <Link to="/student-reportSubmission" id="student-reportSubmission" onClick = {this.updateRSLinkState} className="subtopic">
                  <img className="icon-st" src={document}/>
                  <p className="title-st">
                    REPORT SUBMISSION
                  </p>
                </Link>

              </div>

            </div>

            <div className="main">
              <Routes>
                  <Route path="/student-portfolioConfig" element={<PortfolioConfiguration/>} />

                  <Route path="/student-searchLabs" element={<SearchLabs/>} />

                  <Route path="/student-reportSubmission" element={<StudentReportSubmission/>} />

                  <Route path="/student-mail" element={<Mail />} />
                  <Route path="/student-appList" element={<StudentAppList/>}/>
                  <Route path="/student-profile" element={<StudentProfile/>} />
                  <Route path="/student-dashboard" element={<StudentDashboard/>} />

                </Routes>
            </div>

          </div>
        </div>
      // </Router>
    )
  }
}

const mapStateToProps = (state) => {
  return { currentLinkState: state.currentLinkState }
}

export default connect(mapStateToProps, { currentLinkAction })(StudentHeader)