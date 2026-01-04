import React, { useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

const EXPANDED_HEIGHT = 80; // px - 최상단에서 보여줄 헤더 높이

const Header = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isAtTop, setIsAtTop] = useState(true);
  const navigate = useNavigate();

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    
    if (currentScrollY <= 0) {
      // 페이지 최상단일 때는 항상 보이게 하고 spacer를 유지
      setIsVisible(true);
      setIsAtTop(true);
    } else if (currentScrollY > lastScrollY) {
      // 아래로 스크롤할 때는 숨기기
      setIsVisible(false);
      setIsAtTop(false);
    } else {
      // 위로 스크롤할 때는 보이기 (접힌 상태로 보이도록)
      setIsVisible(true);
      setIsAtTop(false);
    }

    setLastScrollY(currentScrollY);

    
  }, [lastScrollY]);

  const changeLocation = () => {
    console.log("changeLocation start");
    navigate('/');
  }

  useEffect(() => {
    let timeoutId;
    
    const throttledScroll = () => {
      if (timeoutId) return;

      console.log("throttledScroll start");
      
      timeoutId = setTimeout(() => {
        handleScroll();
        timeoutId = null;
      }, 100); // 100ms 간격으로 제한
    };

    window.addEventListener('scroll', throttledScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', throttledScroll);
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [handleScroll]);

  return (
    <>
      <header className={`header ${isVisible ? 'visible' : 'hidden'}`}
              style={{height: EXPANDED_HEIGHT}}>
        <div className="header-container">
          <h1 onClick={changeLocation}>NCJ</h1>
          <nav>
            <ul>
              <li><Link to="/login">로그인</Link></li>
              <li><Link to="/myPage">My Page</Link></li>
              <li><Link to="/personal">개인성적</Link></li>
            </ul>
          </nav>
        </div>
      </header>

      {/* 최상단일 때는 spacer로 콘텐츠를 아래로 밀어줌 (헤더 높이만큼) */}
      <div
        className="header-spacer"
        style={{ height: isAtTop ? `${EXPANDED_HEIGHT}px` : '0px' }}
      />
    </>
  );
};

export default Header; 