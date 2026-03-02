import React, {useState, useEffect, Children} from 'react';
import axios from 'axios';

import MailEntry from './MailEntry';
import MailPopUp from './MailPopUp';
import './styling/Mail.css';

const validateInput = (mailData) => {
  const { recId, title, content } = mailData;
  
  if (!recId || !title || !content) {
    return 'All fields are required';
  }

  const idPattern = /^[0-9]+$/;
  if (!idPattern.test(recId)) {
    return 'Recipient ID should contain only digits';
  }

  return null;
};

const Mail = () => {

  const token = localStorage.getItem('token');
  const headers = {};
  if (token) {
      headers['Authorization'] = `Bearer ${token}`;
  }

  const MAIL_URL = '/api/mail'

  const fixedRecID = "";
  const initialState = {
    recId: fixedRecID,
    title: '',
    content: '',
  };

  const [createdMail, setCreatedMail] = useState(initialState);
  const [incomingMail, setIncomingMail] = useState([]);
  const [sentMail, setSentMail] = useState([]);
  const [curMail, setCurMail] = useState({});
  const [curMailType, setCurMailType] = useState('');
  const [isMailPopUpVisible, setMailPopUpVisible] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const fetchMail = async (mailType) => {
      try {
        const response = await axios.get(`${MAIL_URL}/${mailType}`, {
          signal: controller.signal,
          headers: headers,
        });
        //console.log(`${mailType} mail retrieved : ${response.data.mail}`);
        if (mailType === 'incoming') {
          setIncomingMail(response.data.mail);
        }
        else {
          setSentMail(response.data.mail);
        }
      } catch (error) {
        if (axios.isCancel(error)){
          console.error(`Fetch ${mailType} mail request cancelled`);
        } 
        else {
          console.error(`Error getting ${mailType} mail:` , error);
        }
      }
    };

    fetchMail('incoming');
    fetchMail('sent');

    return () => {
      controller.abort();
    };
  }, []);

  const handleChange = (e) => {
    const {name, value} = e.target;
    setCreatedMail(prevState => ({
      ...prevState, [name]: value
    }));
  }

  const sendMail = async (e) => {
    e.preventDefault();

    const validationError = validateInput(createdMail);
    if (validationError) {
      alert(validationError);
      return;
    }

    try{
      const response = await axios.post(`${MAIL_URL}`, createdMail, {
        headers: headers,
      });
      console.log('Mail sent: ', response.data);
      alert('Mail sent');
      // document.getElementById('MailOverlay').style.display = 'block';
      // document.getElementById('mailSentMessage').style.display = 'block';
      setCreatedMail(initialState);
    }
    catch (error){
      console.error('Error sending mail: ', error);
      alert('Failed to send mail: ' + error.message);
    }
  }

  const viewMail = (mail, mailType) => {
    setCurMail(mail);
    setCurMailType(mailType);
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

    if(curMailType === 'incoming' && !curMail.isRead) {
      readMail();
      setCurMail(prevState => ({
        ...prevState, isRead: true,
      }));
    }
  }

  // function viewMail(mail, mailType){
  //   if (mailType === 'incoming'){
  //     document.getElementById('mailDetailsSendRec').textContent = `Sent by ${mail.senderId}`;
  //   } else {
  //     document.getElementById('mailDetailsSendRec').textContent = `Sent to ${mail.recId}`;
  //   }

  //   const formattedDate = formatDate(mail.createdAt);
  //   document.getElementById('mailDetailsDate').textContent = `Sent on ${formattedDate}`;
  //   document.getElementById('mailDetailsTitle').textContent = `Title: ${mail.title}`;
  //   document.getElementById('mailDetailsContent').textContent = mail.content;

  //   document.getElementById('MailOverlay').style.display = 'block';
  //   document.getElementById('mailDetailsWrapper').style.display = 'block';
  // }

  // function exitPopUp(){
  //   document.getElementById('MailOverlay').style.display = 'none';
  //   document.getElementById('mailDetailsWrapper').style.display = 'none';
  //   document.getElementById('mailSentMessage').style.display = 'none';
  // }

  return (
    <div className = "Mail-wrapper">
      <div className = "MailContainer">
        <div className = "mContainerLeft">
          <div className = "IncomingMail">
            <h3>
              Incoming Mail
            </h3>
            <div className = "IncomingMailbox">
              {incomingMail.length > 0 ? (
                incomingMail.map((mail, index) => (
                  <MailEntry 
                    key = {index} 
                    mail = {mail} 
                    mailType = 'incoming'
                    onClickFunction = {() => viewMail(mail, 'incoming')}/>
                ))
              ) : (
                <p>No incoming mail.</p>
              )}
            </div>
          </div>
          <div className = "SentMail">
            <h3>
              Sent Mail
            </h3>
            <div className = "SentMailbox">
              {sentMail.length > 0 ? (
                sentMail.map((mail, index) => (
                  <MailEntry 
                    key = {index}
                    mail = {mail} 
                    mailType = 'sent'
                    onClickFunction = {() => viewMail(mail, 'sent')}/>
                ))
              ) : (
                <p>No incoming mail.</p>
              )}
            </div>
          </div>
        </div>
        <div className = "mContainerRight">
          <h3 className = "CreateMailTitle">
            Create Mail
          </h3>
          <form className = 'MailForm'>
            <label className = 'MailFormRecIDLabel' 
                    for = "recId">
              Recipient's ID</label>
            <input className = 'MailFormRecIDInput'
                    type = "text" 
                    id = "recId" 
                    name = "recId"
                    value = {createdMail.recId}
                    onChange={handleChange}></input>
            <label className = 'MailFormTitleLabel'
                    for = "title">
                    Title</label>
            <input className = 'MailFormTitleInput'
                    type = "text" 
                    id = "title" 
                    name = "title"
                    value = {createdMail.title}
                    onChange={handleChange}></input>
            <label className = 'MailFormContentLabel'
                    for = "content">Content</label>
            <textarea className = 'MailFormContentTextArea'
                      id = "content" 
                      name = "content"
                      value = {createdMail.content}
                      rows = "14"
                      onChange={handleChange}></textarea>
          </form>
          <div className = "SendMailButtonWrapper">
            <button className = "SendMailButton"
                    id = "sendEmailButton"
                    onClick = {sendMail}>
              Send Mail
            </button>
          </div>

        </div>
      </div>
      <MailPopUp
        id = 'mailPopUp'
        studentName = ''
        mail = {curMail}
        mailType = {curMailType}
        isVisible = {isMailPopUpVisible}
        closeFunction = {() => closeMail()}/>

      {/* <div className = "MailOverlay" id = "MailOverlay">
        <div className = "PopUp" id = "popup">
          <button className = "PopUpExitButton"
                  id = "popUpExitButton"
                  onClick = {exitPopUp}>
            X
          </button>
          <div className = "MailDetailsWrapper"
                id = "mailDetailsWrapper">
            <div className = "MailDetails">
              <div className = "MailDetailsHeader">
                <label 
                  className = "MailDetailsSendRec"
                  id = "mailDetailsSendRec" >Mail Sent by</label>
                <label 
                  className = "MailDetailsDate"
                  id = "mailDetailsDate">Sent on</label>
                <label 
                  className = "MailDetailsTitle"
                  id = "mailDetailsTitle">Title</label>
              </div>
              <p className = "MailDetailsContent"
                id = "mailDetailsContent">
              </p>
            </div>
          </div>
          <div className = "MailSentMessage"
                id = "mailSentMessage">
            <h1 className = "MailSentText">
              Mail Sent
            </h1>
          </div>
          
          
        </div>
      </div> */}
    </div>
  )
}

export default Mail;