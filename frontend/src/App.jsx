import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import BodyMap from './components/BodyMap';

function App() {
    return (
        <Router>
            <Routes>

                <Route path="/" element={<Login />} />

                <Route path="/dashboard" element={<BodyMap />} />
            </Routes>
        </Router>
    );
}

export default App;