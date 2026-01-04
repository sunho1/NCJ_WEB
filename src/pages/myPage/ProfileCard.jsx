import React from 'react';
import './ProfileCard.css';

const ProfileCard = ({ name = '사용자 이름', email = 'user@example.com', bio = '간단한 소개글이 여기에 들어갑니다.', avatarUrl }) => {
  const src = avatarUrl || 'https://via.placeholder.com/200x200.png?text=Avatar';

  return (
    <section className="profile-section">
      <div className="left-photo">
        <img src={src} alt="avatar" className="avatar-img" />
      </div>

      <div className="right-info">
        <h2 className="user-name">{name}</h2>
        <p className="user-email">{email}</p>
        <p className="user-bio">{bio}</p>
        <div className="action-row">
          <button className="edit-btn">프로필 수정</button>
          <button className="logout-btn">로그아웃</button>
        </div>
      </div>
    </section>
  );
};

export default ProfileCard;
