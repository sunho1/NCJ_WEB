import React, { useState } from "react";
import './myPage.css'
import ProfileCard from './ProfileCard'
import TabButtons from './TabButtons'

const MyPage = () => {
    const [activeTab, setActiveTab] = useState('profile');

    return (
        <div className="my-page">
            <header className="mypage-header">
                <h1>마이페이지</h1>
            </header>

            <ProfileCard
                name="사용자 이름"
                email="user@example.com"
                bio="간단한 소개글이 여기에 들어갑니다. 흠 티원 화이팅!"
            />

            <section className="tabs-section">
                <TabButtons activeTab={activeTab} setActiveTab={setActiveTab} />

                <div className="tab-content">
                    {activeTab === 'profile' && (
                        <div className="tab-panel">
                            <h3>프로필 정보</h3>
                            <p>이름: 사용자</p>
                            <p>이메일: user@example.com</p>
                        </div>
                    )}

                    {activeTab === 'posts' && (
                        <div className="tab-panel">
                            <h3>작성한 게시물</h3>
                            <p>아직 작성한 게시물이 없습니다.</p>
                        </div>
                    )}

                    {activeTab === 'settings' && (
                        <div className="tab-panel">
                            <h3>계정 설정</h3>
                            <p>알림, 비밀번호 변경 등 설정 항목이 들어갑니다.</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    )
}

export default MyPage;