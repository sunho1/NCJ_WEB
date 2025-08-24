import React from 'react';
import './Main.css';

const Main = () => {
  return (
    <main className="main">
      <div className="main-container">
        <section className="hero">
          <h2>Welcome to NCJ Web</h2>
          <p>NCJ에 오신 것을 환영합니다</p>
        </section>
        <section className="content">
          <h3>Featured Content</h3>
          <div className="content-grid">
            <div className="content-item">
              <h4>소개</h4>
              <p>NCJ를 소개합니다.</p>
            </div>
            <div className="content-item">
              <h4>Feature 2</h4>
              <p>Description of feature 2</p>
            </div>
            <div className="content-item">
              <h4>Feature 3</h4>
              <p>Description of feature 3</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Main; 