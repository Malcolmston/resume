import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { fajr } from '@awesome.me/kit-ca7feb014e/icons';

import Template from './components/template';
import Card from './components/card';

import './App.css';


// This is the main App component that renders the Card and Toolbar components
// It uses Tailwind CSS for styling and is responsive
// The Card component is a simple card with a title and content

function App() {
  const sections = [
    {
      name: 'Home',
      icon: <FontAwesomeIcon icon={fajr.faHouse} />,
      body: (
        <div className="home flex items-center justify-center min-h-screen bg-gray-100 w-full">
          <Card title="Welcome to My Portfolio" content="This is a simple portfolio page built with React and Tailwind CSS." />
        </div>
      )
    },
    {
      name: 'About',
      icon: <FontAwesomeIcon icon={fajr.faUser} />,
      body: <Card title="About Me" content="This is the about section where you can learn more about me." />
    },
    {
      name: 'Code',
      icon: <FontAwesomeIcon icon={fajr.faCode} />,
      body: <Card title="Code" content="This section showcases my coding skills and projects." />
    },
    {
      name: 'Projects',
      icon: <FontAwesomeIcon icon={fajr.faFolder} />,
      body: <Card title="Projects" content="Here are some of my projects that I have worked on." />
    },
    {
      name: 'Contact',
      icon: <FontAwesomeIcon icon={fajr.faEnvelope} />,
      body: <Card title="Contact" content="Feel free to reach out to me through this section." />
    }
  ];

  return (
    <div className="App min-h-screen bg-gray-100 flex flex-col">
      <div className="w-full flex justify-center">
        <Template sections={sections} />
      </div>
    </div>
  );
}

export default App;
