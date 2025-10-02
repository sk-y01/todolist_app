import React, { useRef, useState } from 'react';
import './TodoEditor.scss';

function TodoEditor({ onCreate }) {
  // 이벤트함수를 별도로 받아서 처리할지, 콜백함수로 직접 받아서 처리할지
  
  const [content, setContent] = useState('');
  const inputRef = useRef(); // 빈 값은 못들어가게 (inputRef: 선택자로 사용)

  const onChangeHandler = (e) => {
    setContent(e.target.value); // 입력된 값을 받음
  };
  const onSubmit = () => {
    if(!content) { 
      inputRef.current.focus(); // 아무것도 입력안하고 추가를 누르면 포커스 상태로 됨
      return; // 반환 값이 없음. 아래를 실행안함
    }
    onCreate(content); // onCreate에 content를 담아 전달
    setContent('');  // 입력창 리셋(정석방법)
  };
  const onKeyDownHandler = (e) => {
    if(e.keyCode === 13) { // enter의 번호 : 13
      onSubmit();
    }
  }
  return (
    <section className='TodoEditor'>
      <h4>새로운 Todo 작성하기 🖊 </h4>
      <div className="editor_wrapper">
        <input 
          ref={inputRef}
          value={content} 
          placeholder='새로운 Todo...' 
          onChange={onChangeHandler}
          onKeyDown={onKeyDownHandler}
        />
        <button onClick={onSubmit}>추가</button>
      </div>
    </section>
  )
};

export default TodoEditor;
