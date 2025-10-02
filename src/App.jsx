import React, { useRef, useState } from 'react'
import './App.scss'
import Header from './components/Header';
import TodoEditor from './components/TodoEditor';
import TodoList from './components/TodoList';

const mockTodos = [
  {
    id : 0,
    isDone : false,
    content : '리액트 공부하기',
    createDate : new Date().getTime()
  },
  {
    id : 1,
    isDone : false,
    content : '영화 보기',
    createDate : new Date().getTime() /* getTime() : 타임스탬프 : 1970.1.1 0시0분0초 부터 현재까지의 시간 */
  },
  {
    id : 2,
    isDone : false,
    content : '맛집 찾아가기',
    createDate : new Date().getTime()
  }
];

function App() {
  const [ todos, setTodos ] = useState(mockTodos); // 초기값이 mockTodo 배열이라서 바로 넣음. []넣으면 배열로 한 번 더 감싸는 것,..
  const idRef = useRef(3); // 아이디가 2번까지 있어서 초기값을 3으로 설정

  const onCreate = (content) => { // content 를 매개변수로 사용(TodoEditor에서 받아옴)
    const newItem = { // newItem : 새로운 아이템 생성
      id : idRef.current, // onCreate를 실행하면 3이 들어옴
      content, // key, value가 같으면 생략
      isDone : false,
      createDate : new Date().getTime()
    };
    setTodos([newItem, ...todos]); // newItem 값을 스프레드로 todos 에 있는 내용이랑 합쳐줌..
    idRef.current += 1; // 기존 값에 +1을 더하기(+= 말고 +만 사용하면 계속 3임)
  };

  // 업데이트
  const onUpdate = (targetId) => {
    setTodos(
      todos.map( it =>  // 상태 바꿔서 반환
        // 삼항연산자(if보다 간편하게)
        it.id === targetId ? {...it,isDone : !it.isDone}: it
        // if
        // if(it.id === targetId) { // 같으면 객체로 리턴
        //   return { // 객체의 특성
        //     ...it,
        //     isDone : !it.isDone /* 클릭할 때 마다 상태가 바뀜 */
        //   }
        // } else {
        //   return it
        // }
      )
    )
  }

  // 삭제
  const onDelete = (targetId) => {
    setTodos(todos.filter(it => it.id !== targetId)); 
  }

  return (
    <div className='App'>
      <Header />
      <TodoEditor onCreate={onCreate} /> {/* onCreate 이름으로 onCreate 함수전달 */}
      <TodoList 
        todos={todos} 
        onUpdate={onUpdate}
        onDelete={onDelete}
      />
    </div>
  )
}

export default App;
