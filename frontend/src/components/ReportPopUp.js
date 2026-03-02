import './styling/ReportPopUp.css';
import {formatDate} from '../utils/FormatDate';
import axios from 'axios';
import React, {useState, useEffect} from 'react';

const ReportPopUp = ({studentName, report, isVisible, closeFunction}) => {

  const UPLOADS_URL = '/api/uploads';
  
  const [currentFile, setCurrentFile] = useState(null);
  
  useEffect(() => {
    const controller = new AbortController();

    const fetchFile = async (fileId) => {
      try {
        const response = await axios.get(`${UPLOADS_URL}/${fileId}`, {
            signal: controller.signal,
        });
        setCurrentFile(response.data.file);
      } catch (error) {
        if (axios.isCancel(error)) {
            console.error(`Fetch file request cancelled`);
        }
        else {
            console.error(`Error getting file:` , error);
        }
      }
    };

    if (report.file) {
      fetchFile(report.file);
    }
    else {
      setCurrentFile(null);
    }

    return () => {
      controller.abort();
    };
  }, [report]);

  const downloadFile = async (fileId) => {
    try {
      const response = await axios.get(`${UPLOADS_URL}/download/${fileId}`, {
        responseType: 'blob',
      });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', response.headers['content-disposition'].split('=')[1]);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error downloading file: ', error);
    }
  };

  const formattedDate = formatDate(report.createdAt);

  return (
    <div className = {`ReportOverlay ${isVisible ? 'visible' : 'hidden'}`} id = "reportOverlay">
        <div className = "PopUp" id = "popup">
          <button className = "PopUpExitButton"
                  id = "popUpExitButton"
                  onClick = {() => closeFunction()}
                  >
            X
          </button>
          <div className = "ReportWrapper">
            <div className = 'ReportDetails'>
              <div className = 'ReportDetailsHeader'>
                <label className = 'ReportDetailsSender'>
                  {`Progress report sent by ${studentName} (${report.student})`}
                </label>
                <label className = 'ReportDetailsDate'>
                  {`Sent on ${formattedDate}`}
                </label>
                <label className = 'ReportDetailsTitle'>
                  {`Title: ${report.title}`}
                </label>
              </div>
              <p className = 'ReportDetailsContent'>
                {report.text}
              </p>
              <div className = 'ReportDetailsFooter'>
                <button 
                  className = {`ReportFileDownloadButton`}
                  disabled = {!report.file}
                  onClick = {() => downloadFile(report.file)}>
                    Download File
                </button>
                <label className = 'ReportFileDownloadLabel'>
                  {currentFile ? (currentFile.filename) : 'No attachment'}
                </label>
              </div>
            </div>
          </div>
          
        </div>
      </div>
  );
};

export default ReportPopUp;

