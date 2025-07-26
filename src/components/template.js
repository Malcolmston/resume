import React from 'react';

/**
 * Template class component
 * Renders a toolbar and the active section's body based on the sections prop.
 * sections: [{ name, icon, body }]
 */
class Template extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      activeSection: props.sections[0]?.name || ''
    };
    this.handleButtonClick = this.handleButtonClick.bind(this);
  }

  handleButtonClick(name) {
    this.setState({ activeSection: name });
  }

  render() {
    const { sections } = this.props;
    const { activeSection } = this.state;
    const active = sections.find(s => s.name === activeSection);

    return (
      <div className="flex flex-col min-h-screen w-full">
        <div className="toolbar flex flex-row space-x-4 p-4 bg-gray-200 rounded-none shadow-md w-full">
          {sections.map((section, idx) => (
            <button
              key={idx}
              onClick={() => this.handleButtonClick(section.name)}
              className={`flex items-center space-x-2 px-3 py-2 rounded transition-colors duration-300
                ${activeSection === section.name
                  ? 'bg-blue-700 text-white'
                  : 'bg-blue-500 text-white hover:bg-blue-600'}
              `}
            >
              <span>{section.icon}</span>
              <span>{section.name}</span>
            </button>
          ))}
        </div>
        <div className="flex flex-col items-center justify-center flex-1 w-full">
          {active && active.body}
        </div>
      </div>
    );
  }
}

export default Template;