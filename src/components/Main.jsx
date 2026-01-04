import React from 'react';
import './Main.css';
import { useNavigate } from 'react-router-dom';

const Main = () => {
  const navigate = useNavigate();

  const handleHeroClick = () => {
    console.log('Hero section clicked');
    // 여기에 원하는 동작 추가
  };

  const handleContentClick = () => {
    console.log('Content section clicked');
    // 여기에 원하는 동작 추가
  };

  const handleContentItemClick = (itemName) => {
    console.log(`${itemName} clicked`);
    // 여기에 각 아이템별 동작 추가
    switch(itemName) {
      case '소개':
        navigate('/main/intro');
        break;
      case 'Feature 2':
        // Feature 2 관련 동작
        break;
      case 'Feature 3':
        // Feature 3 관련 동작
        break;
      default:
        break;
    }
  };

  return (
    <main className="main">
      <div className="main-container">
        <section className="hero clickable" onClick={handleHeroClick}>
          <h2>Welcome to NCJ Web</h2>
          <p>NCJ에 오신 것을 환영합니다</p>
        </section>
        <section className="content clickable" onClick={handleContentClick}>
          <h3>Featured Content</h3>
          <div className="content-grid">
            <div 
              className="content-item clickable" 
              onClick={(e) => {
                e.stopPropagation(); // 부모 요소의 클릭 이벤트 방지
                handleContentItemClick('소개');
              }}
            >
              <h4>소개</h4>
              <p>NCJ를 소개합니다.</p>
            </div>
            <div 
              className="content-item clickable" 
              onClick={(e) => {
                e.stopPropagation(); // 부모 요소의 클릭 이벤트 방지
                handleContentItemClick('Feature 2');
              }}
            >
              <h4>Feature 2</h4>
              <p>Description of feature 2</p>
            </div>
            <div 
              className="content-item clickable" 
              onClick={(e) => {
                e.stopPropagation(); // 부모 요소의 클릭 이벤트 방지
                handleContentItemClick('Feature 3');
              }}
            >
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