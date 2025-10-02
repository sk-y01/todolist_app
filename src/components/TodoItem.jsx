import React from 'react'

function TodoItem({id, isDone, content, createDate, onUpdate, onDelete }) {
  
  const onChangeCheckbox = () => { // 체크박스의 상태가 바뀌면
    onUpdate(id);
  }

  // 삭제
  const onClickDelete = () => {
    onDelete(id)
  }

  return (
    <div className={isDone ? 'TodoItem active' : 'TodoItem'} > {/* {} :: 자바스크립트 문장 */}
      <div className="checkbox_col">
        <input 
          onChange={onChangeCheckbox}
          checked={isDone} 
          type="checkbox"
        />
      </div>
      <div className="title_col">{content}</div>
      <div className="date_col">
        {new Date(createDate).toLocaleDateString()} {/* createDate 기준시간 */}
        </div>
      <div className="btn_col">
        <button onClick={onClickDelete}>삭제</button>
      </div>
    </div>
  )
}

export default TodoItem
