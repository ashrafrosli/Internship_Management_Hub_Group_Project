import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { connect } from 'react-redux';
import { currentLinkAction } from '../actions';

import './styling/header.css';
import './styling/template.css';

import StudentHeader from './StudentHeader';
import ProfessorHeader from './ProfessorHeader';
import SignLogRouter from './SignLogRouter';

class App extends React.Component {
  componentDidMount() {
    const { pathname } = window.location;
    const linkState = pathname.split('/')[1];
    this.props.currentLinkAction(linkState);
  }

  renderHeader = () => {
    const { currentLinkState } = this.props;
    if (typeof currentLinkState === 'string') {
      if (currentLinkState.startsWith('student-')) {
        return <StudentHeader />;
      } else if (currentLinkState.startsWith('professor-')) {
        return <ProfessorHeader />;
      } else {
        return <SignLogRouter />;
      }
    }
    return null;
  }

  render() {
    return (
      <Router>
        {this.renderHeader()}
      </Router>
    );
  }
}

const mapStateToProps = (state) => {
  return { currentLinkState: state.currentLinkState };
}

export default connect(mapStateToProps, { currentLinkAction })(App);
