import React, { useState, useEffect } from 'react';
import axios from 'axios';
import user from '../icons/person.png';

import './styling/StudentApplicationList.css';

const StudentApplicationList = () => {
  const token = localStorage.getItem('token');

  const headers = {};
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const APP_URL = '/api/applications';
  const USER_URL = '/api/users';
  const LAB_URL = '/api/labs';
  const FILE_URL = '/api/uploads';
  const [apps, setApps] = useState([]);
  const [profs, setProfs] = useState([]);
  const [labs, setLabs] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    const fetchProfs = async () => {
      try {
        const response = await axios.get(`${USER_URL}/all`, {
          signal: controller.signal,
          headers: headers,
        });
        const profs = response.data.users.filter(user => user.type === 'professor');

        const profWithPictures = await Promise.all(
          profs.map(async prof => {
            let newProfilePic = user;

            if (prof.profile_pic) {
              try {
                const pictureResponse = await axios.get(`${FILE_URL}/pictures/${prof.profile_pic}`, {
                  signal: controller.signal,
                  headers: headers,
                });
                newProfilePic = pictureResponse.data.picture || user; // Use default if picture not found
              } catch (error) {
                console.error(`Error fetching picture for ${prof.name}:`, error);
              }
            }
            return {
              ...prof,
              profile_pic: newProfilePic,
            };
          })
        );

        setProfs(profWithPictures);
      } catch (error) {
        console.error('Error fetching all professors:', error);
      }
    }

    const fetchApps = async () => {
      try {
        const response = await axios.get(`${APP_URL}`, {
          signal: controller.signal,
          headers: headers,
        });
        setApps(response.data.applications);
      } catch (error) {
        if (axios.isCancel(error)) {
          console.error(`Fetch application count request cancelled`);
        } else {
          console.error(`Error getting application count:`, error);
        }
      }
    }

    const fetchLabs = async () => {
      try {
        const response = await axios.get(`${LAB_URL}`, {
          signal: controller.signal,
          headers: headers,
        });
        setLabs(response.data.labs);
        console.log(response.data.labs);
      } catch (error) {
        console.error('Error fetching all labs:', error);
      }
    };

    fetchProfs();
    fetchApps();
    fetchLabs();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <div className="sal-container">
      <h1 className="sal-h1">Applications List</h1>
      {
        apps.length > 0 ? (
          apps.map(app => {
            const prof = profs.find(prof => prof.userId === app.profId) || {};
            const lab = labs.find(lab => lab._id === app.labId) || {};
            return (
              <div key={app._id} className={`section ${app.status.toLowerCase()}`}>
                <div className="sal-application">
                  <img 
                    className="icon-professor"
                    src={prof.profile_pic || user}
                    alt='profile pic of professor' />
                  <div className="details">
                    <div>
                      <span>{lab.major || 'Major'}</span>
                      <strong>{lab.name || 'Lab Name'}</strong>
                      <em>{prof.name || 'Professor Name'}</em>
                    </div>
                    <h2>{app.status.toUpperCase()}</h2>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <h3>You have not applied to any labs yet.</h3>
        )
      }
    </div>
  );
};

export default StudentApplicationList;
