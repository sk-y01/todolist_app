import React, { useState } from 'react';
import './TodoList.scss';
import TodoItem from './TodoItem';

function TodoList({ todos, onUpdate, onDelete }) {
  const [search, setSearch] = useState('');

  const onChangeHandler =(e) => {
    setSearch(e.target.value)
  };
  const getSearchResult = () => { // search 가 비어있으면 todos/ search 내용을 todos에서 필터로 찾음(filter : 가공해서 조건에 맞는 데이터들을 배열로 반환)
    return search === ''
      ? todos  /* 아무것도 검색하지 않으면 기본 전체 목록이 뜸 */
      : todos.filter(it => 
          it.content.toLowerCase().includes(search.toLowerCase()) /* 필터로 검색해서 대, 소문자 상관없이 검색하는데 includes(안에)검색 내용이 있는지 확인 */
        );
  };

  return (
    <section className='TodoList'>
      <h4>Todo List 📌
        {/* <span className='material-icons'>format_list_bulleted</span> */}
      </h4>
      <input 
      value={search}
      className='searchbar' 
      onChange={onChangeHandler}
      placeholder='검색어를 입력하세요.' 
      />
      <div className="list_wrapper">
        {
          getSearchResult().map(it => {
            return <TodoItem 
              key={it.id} 
              {...it} 
              onUpdate={onUpdate}
              onDelete={onDelete}
            /> // {...it} :: 덩어리를 가져옴, 배열이 아님
          })
        }
      </div>
    </section>
  )
} 

export default TodoList
