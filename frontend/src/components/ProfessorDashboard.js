import React, {useState, useEffect} from 'react';
import axios from 'axios';
import './styling/ProfessorDashboard.css';
import './MailEntry'
import MailEntry from './MailEntry';
import ReportEntry from './ReportEntry';
import ReportPopUp from './ReportPopUp';
import MailPopUp from './MailPopUp';

const ProfessorDashboard = () => {
  const token = localStorage.getItem('token');

  const headers = {};
  if (token) {
      headers['Authorization'] = `Bearer ${token}`;
  }

  const APP_URL = '/api/applications';
  const MAIL_URL = '/api/mail';
  const REPORT_URL = '/api/reports';
  const NOTE_URL = '/api/notes';
  const USER_URL = '/api/users';
  const LAB_URL = '/api/labs';
  
  const [user, setUser] = useState({});
  const [note, setNote] = useState('');
  const [mail, setMail] = useState([]);
  const [lab, setLab] = useState({});
  const [appCount, setAppCount] = useState(0);
  const [reports, setReports] = useState([]);
  const [curReport, setCurReport] = useState({});
  const [curMail, setCurMail] = useState({});
  const [isReportPopUpVisible, setReportPopUpVisible] = useState(false);
  const [isMailPopUpVisible, setMailPopUpVisible] = useState(false);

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

    const fetchMail = async () => {
        try {
            const response = await axios.get(`${MAIL_URL}/incoming`, {
                signal: controller.signal,
                headers: headers,
            });
            setMail(response.data.mail);
        } catch (error) {
            if (axios.isCancel(error)) {
                console.error(`Fetch mail request cancelled`);
            }
            else {
                console.error(`Error getting mail:` , error);
            }
        }
    }; 

    const fetchAppCount = async () => {
      try {
        const response = await axios.get(`${APP_URL}/count/Ongoing`, {
            signal: controller.signal,
            headers: headers,
        });
        setAppCount(response.data.appCount);
      } catch (error) {
          if (axios.isCancel(error)) {
              console.error(`Fetch application count request cancelled`);
          }
          else {
              console.error(`Error getting application count:` , error);
          }
      }
    }

    const fetchReports = async () => {
        try {
            const response = await axios.get(`${REPORT_URL}/plus`, {
                signal: controller.signal,
                headers: headers,
            });
            setReports(response.data.reports);
        } catch (error) {
            if (axios.isCancel(error)) {
                console.error(`Fetch reports request cancelled`);
            }
            else {
                console.error(`Error getting reports:` , error);
            }
        }
    };

    const fetchNote = async () => {
        try {
            const response = await axios.get(`${NOTE_URL}`, {
                signal: controller.signal,
                headers: headers,
            });
            setNote(response.data.note || '');
        } catch (error) {
            if (axios.isCancel(error)) {
                console.error(`Fetch note request cancelled`);
            }
            else {
                console.error(`Error getting note:` , error);
            }
        }
    }

    const fetchLab = async () => {
      try {
        const response = await axios.get(`${LAB_URL}/me`, {
            headers: headers,
        });
        setLab(response.data.lab);
      } catch (error) {
          if (axios.isCancel(error)) {
              console.error(`Fetch lab request cancelled`);
          }
          else {
              console.error(`Error getting lab:` , error);
          }
      }
    };

    fetchUser();
    fetchLab();
    fetchMail();
    fetchAppCount();
    fetchReports();
    fetchNote();

    return () => {
        controller.abort();
    };
  }, []);


  const handleChange = (e) => {
      setNote(e.target.value);
  };

  const handleSave = async (e) => {
      e.preventDefault();
      try {
          const response = await axios.put(NOTE_URL, {note}, {
              headers: headers,
          });
          //console.log('Note saved:', response.data);
          alert('Note saved');
      } catch (error) {
          //console.error('Error saving:', error);
          alert('Failed to save note: ' + error.message);
      }
  };

  const viewMail = (mail) => {
    setCurMail(mail);
    setMailPopUpVisible(true);
  }

  const closeMail = () => {
    setMailPopUpVisible(false);

    const readMail = async () => {
      try {
        const response = await axios.put(`${MAIL_URL}/${curMail._id}`, {isRead: true}, {
          headers: headers,
        });
        console.log(response.data);
      } catch (error) {
        console.log('Failed to update read status of mail: ' + error);
      }
    };

    if(!curMail.isRead) {
      readMail();
      setCurMail(prevState => ({
        ...prevState, isRead: true,
      }));
    }
  }

  const viewReport = (report) => {
    //console.log(report.file ? true : false);
    setCurReport(report);
    setReportPopUpVisible(true);
  };

  const closeReport = () => {
    setReportPopUpVisible(false);
      
    const readReport = async () => {
      try {
        const response = await axios.put(`${REPORT_URL}/${curReport._id}`, {isRead: true}, {
          headers: headers,
        });
        console.log(response.data);
      } catch (error) {
        console.log('Failed to update read status of report: ' + error);
      }
    };

    if(!curReport.isRead) {
      readReport();
      setCurReport(prevState => ({
        ...prevState, isRead: true,
      }));
    }
  };
  
return (
  <div className = "ProfessorDashboard-wrapper">
    {
      user.labId ? (
<body>
  <div className="ProfessorDashboard-header">
      <h1>{lab.name}</h1>
      <h2>{user.name}</h2>
  </div>
  <div className="ProfessorDashboard-panel">
      <div className="ProfessorDashboard-upper-half">
          <div className="ProfessorDashboard-upper-half-left">
              <h3>Unread Mail</h3>
              <div className="ProfessorDashboard-button-list">
                  {mail.length > 0 ? (
                      mail
                      .filter(currentMail => !currentMail.isRead)
                      .map((currentMail, index) => (
                      <MailEntry 
                          key = {index}
                          mail = {currentMail} 
                          mailType = 'incoming'
                          onClickFunction = {() => viewMail(currentMail)}/>
                          ))
                      ) : (
                          <p>No incoming mail.</p>
                  )}
              </div>
          </div>
          <div className = "ProfessorDashboard-upper-half-right">
            <div className = "ProfessorDashboard-ongoing-apps">
              <h3>Ongoing Applications</h3>
              <h1>{appCount}</h1>
            </div>
            <div className = "ProfessorDashboard-lab-slots"> 
              <h3>Lab Slots</h3>
              <h1>{lab.slots}/{lab.maxSlots}</h1>
            </div>
          </div>
      </div>
      <div className="ProfessorDashboard-lower-half">
          <div className="ProfessorDashboard-box half">
              <h3>Submitted Progress Reports</h3>
              <div className="ProfessorDashboard-button-list">
                  {reports.length > 0 ? (
                      reports
                      .filter(report => !report.isRead)
                      .map((report, index) => (
                      <ReportEntry
                          className = "reportEntries"
                          key = {index}
                          report = {report} 
                          onClickFunction = {() => viewReport(report)}/>
                          ))
                      ) : (
                          <p>No reports.</p>
                  )}
              </div>
          </div>
          <div className="ProfessorDashboard-box half">
              <h3>Personal Notes</h3>
              <form id="ProfessorDashboard-noteForm">
                  <textarea 
                      id="noteText"
                      name='text'
                      value = {note.text} 
                      rows="4" 
                      cols="50" 
                      placeholder="Enter your notes here..."
                      onChange = {handleChange}>
                  </textarea>
                  <button 
                      onClick = {handleSave}>Save Note</button>
              </form>
          </div>
      </div>
  </div>
  <ReportPopUp 
      id = 'reportPopUp'
      studentName = ''
      report = {curReport}
      isVisible = {isReportPopUpVisible} 
      closeFunction = {() => closeReport()}/>
  <MailPopUp
      id = 'mailPopUp'
      studentName = ''
      mail = {curMail}
      mailType = 'incoming'
      isVisible = {isMailPopUpVisible}
      closeFunction = {() => closeMail()}/>
</body>
      ) : (
      <h1>
        You have not created a lab yet.   
      </h1>
      )
    }

    </div>
  )
}

export default ProfessorDashboard;