
import { useState, useEffect } from 'react';
import './App.css';
import deletebtn from "./deletebtn.png";
import { useSelector, useDispatch } from 'react-redux';
import { addTodo, deleteTodo, toggleTodo } from './todoSlice';


function App() {
  
  const [input, setInput] = useState('')
  const [deadline, setDeadline] = useState(getLocalDateTimeString())
  const [error, setError] = useState('')
   const [filter, setFilter] = useState("all");

  const todos = useSelector(state => state.todos)
  const dispatch = useDispatch()
  console.log(todos)

  useEffect(() =>{
    localStorage.setItem("todos", JSON.stringify(todos))
  }, [todos])


  const addTodoHandler = (e) => {
    e.preventDefault();
    if(input.trim()===""){
      setError("empty todo")
      return;
    }
    dispatch(addTodo({text:input, deadline}))
    setInput('')
    setError(' ')
    
  }

    function deadlineHandler(deadlineString) {
    const Newdeadline = new Date(deadlineString);
    const now = new Date();

    const diffMs = Newdeadline - now;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffHrs = Math.floor(
      (diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    
    
    if((diffMs < 0)  && (diffMs >  -(1000 * 60 * 60))){
        return `recently expired`
      }else if((diffMs > 0)  && (diffMs <  (1000 * 60 * 60))){
        return `recently added`
      }

    if (diffMs < 0) {
      if (Math.abs(diffDays) === 0) {
        return `Deadline expired ${Math.abs(diffHrs)} ago`;
      }
      return `Deadline expired ${Math.abs(diffDays)} days and ${Math.abs(
        diffHrs
      )} hours ago`;
    } else {
      if (Math.abs(diffDays) === 0) {
        return `Due today, in ${Math.abs(diffHrs)} hours`;
      }
      return `Due in ${Math.abs(diffDays)} days and ${Math.abs(diffHrs)} hours `;
    }
  }

  function getLocalDateTimeString() {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const localDate = new Date(now.getTime() - offset * 60 * 1000);
  return localDate.toISOString().slice(0, 16);
}

  const getFilteredTodos = () => {
    if (filter === "completed") {
      return todos.filter((todo) => todo.completed);
    } else if (filter === "incomplete" ) {
      return todos.filter((todo) => !todo.completed);
    } else {
      return todos;
    }
  };

  const displayedTodos = getFilteredTodos();

  const completedTodos = todos.filter((todo) => todo.completed);
  const item_left = todos.length - completedTodos.length;

  return (
  <div className='container'>
    <form className='form' onSubmit={addTodoHandler}>
       <div className='input-box'>
       <input 
          className={`${"input"} ${error ? "input-error" : ""}`}
          value={input}
          placeholder="what needs to be done ?"
          onChange={(e) => setInput(e.target.value)}
         />
       <input 
         type='datetime-local'
         className='deadline'
         value={deadline}
         onChange={(e) => setDeadline(e.target.value)}
         />
      <button className='addbtn'>Add Task</button> 
      </div>      
    </form>
  

       {/* <div className="list">
        {displayedTodos.map((todo) => (
          <div className="todo-item" key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => dispatch(toggleTodo(todo))}
            />
            <span
              className={`${"todo-left"} ${todo.completed ? "completed" : ""}`}
            >
              {todo.text}
            </span>
            <div className="todo-middle sec">
              {deadlineHandler(todo.deadline)}
            </div>
            <button  onClick={() => dispatch(deleteTodo(todo))}>
              <img
                className="todo-right"
                src={deletebtn}
                alt="deleteicon"
                width="20"
                height="15"
              />
            </button>
          </div>
        ))}
      </div> */}

       <div className="list">
        {displayedTodos.map((todo) => (
          <div className="todo-item" key={todo.id}>
            <div className="first">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => dispatch(toggleTodo(todo))}
            />
            <span
              className={`${"todo-left"} ${todo.completed ? "completed" : ""}`}
            >
              {todo.text}
            </span>
            </div>
            <div className="todo-middle sec">
              {deadlineHandler(todo.deadline)}
            </div>
            <div className="third">
            <button className="btn" onClick={() => dispatch(deleteTodo(todo))}>
              <img
                className="todo-right"
                src={deletebtn}
                alt="deleteicon"
                width="20"
                height="15"
              />
            </button>
            </div>
          </div>
        ))}
      </div>


       <div className="footers ">
        <button onChange={displayedTodos} className="footer">
          items left {item_left}
        </button>
        <button
          onChange={displayedTodos}
          className={`${"footer"} ${filter === "all" ? "activeBtn" : ""}`}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          onChange={displayedTodos}
          className={`${"footer"} ${filter === "completed" ? "activeBtn" : ""}`}
          onClick={() => setFilter("completed")}
        >
          Completed
        </button>
        <button
          onChange={displayedTodos}
          className={`${"footer"} ${filter === "incomplete" ? "activeBtn" : ""}`}
          onClick={() => setFilter("incomplete")}
        >
          Active
        </button>
      </div>     
  </div>
  );
}

export default App;
