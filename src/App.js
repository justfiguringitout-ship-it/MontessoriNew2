import React, { useState } from 'react';
import AppRouted from './AppRouted';
import AppShowcase from './AppShowcase';
import './App.css';
import { Route } from 'react-router-dom';
import Screen6State2CategorySelected from './components/Screen6State2CategorySelected.jsx';
import Screen7State1WordWorksheetCustomization from './components/Screen7State1WordWorksheetCustomization.jsx';
import Screen7State2MathWorksheetCustomization from './components/Screen7State2MathWorksheetCustomization.jsx';
import Screen7State3GenerationComplete from './components/Screen7State3GenerationComplete.jsx';
import Screen8State1PersonalContentLibrary from './components/Screen8State1PersonalContentLibrary.jsx';
import Screen8State2ContentDetailView from './components/Screen8State2ContentDetailView.jsx';

function App() {
  const [showRouted, setShowRouted] = useState(true);

  if (showRouted) {
    return <AppRouted setShowRouted={setShowRouted} />;
  }

  return <AppShowcase setShowRouted={setShowRouted} />;
}

export default App;
