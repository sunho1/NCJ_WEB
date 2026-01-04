import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Main from './components/Main';
import Login from './pages/logIn/login';
import MyPage from './pages/myPage/myPage';
import Intro from './pages/main/intro/Intro';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<Main />} />
          <Route path="/login" element={<Login />} />
          <Route path="/myPage" element={<MyPage />} />
          <Route path="/personal" element={<div>개인성적 페이지</div>} />
          <Route path="/main/intro" element={<Intro />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App; 