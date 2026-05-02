import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavigationBar from './components/NavigationBar.jsx';
import Home from './components/Home.jsx';
import AddTask from './components/AddTasks.jsx';
import EditTask from './components/EditTask.jsx';

function App() {
  return (
    <Router>
      <NavigationBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/addTasks" element={<AddTask />} />
        <Route path="/updateTasks/:id" element={<EditTask />} />
      </Routes>
    </Router>
  );
}

export default App;