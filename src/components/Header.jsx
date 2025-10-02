import React from 'react';

// 날짜 보여주기
function Header() {
  return (
    <header className='Header'>
      <h2>오늘은 📓</h2>
      <h2>{new Date().toDateString()}</h2> {/* date를 문자로 */}
    </header>
  )
};

export default Header;