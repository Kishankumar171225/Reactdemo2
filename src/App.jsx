import { useState } from 'react';
import './App.css';

function Welcome({ name }) {
  return <h3>Hello, {name}! Welcome to React.</h3>;
}

function PropsExample() {
  const [name, setName] = useState('Developer');

  return (
    <div className="interactive-demo">
      <h3>3. Props Example</h3>
      <p>This demonstrates how data is passed between components using props.</p>

      <Welcome name={name} />
      
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <PropsExample />
    </div>
  );
}

export default App;
