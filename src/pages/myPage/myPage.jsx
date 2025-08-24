import React from "react";
import './myPage.css'

const MyPage = () => {
    return (
        <div className="my-page">
            <h1>My Page</h1>
            <p>마이페이지입니다.</p>
            <div className="user-info">
                <h2>사용자 정보</h2>
                <p>이름: 사용자</p>
                <p>이메일: user@example.com</p>
            </div>
        </div>
    )
}

export default MyPage;