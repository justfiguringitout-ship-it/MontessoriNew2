import React, { useState } from 'react';
import AppRouted from './AppRouted';
import AppShowcase from './AppShowcase';
import './App.css';

function App() {
  const [showRouted, setShowRouted] = useState(true);

  if (showRouted) {
    return <AppRouted setShowRouted={setShowRouted} />;
  }

  return <AppShowcase setShowRouted={setShowRouted} />;
}

export default App;
