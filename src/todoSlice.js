import { createSlice } from "@reduxjs/toolkit";

// const initialState = {
//     todos : [
//         {id: 1, text: "xyz", completed: false, deadline: "2025-08-25T16:52"},
//         {id: 2, text: "abc", completed: false, deadline: "2025-08-25T16:52"}
//     ]

    
// }

const initialState = (() => {
  const saved = localStorage.getItem("todos");
  return saved ? JSON.parse(saved) : [
      {id: 1, text: "xyz", completed: false, deadline: "2025-08-25T16:52"},
      {id: 2, text: "abc", completed: false, deadline: "2025-08-25T16:52"}
  ];
})();


export const todoSlice = createSlice({
    name: 'todo',
    initialState: {
    todos: initialState,
    filter: 'all'
  },
    reducers : {
         addTodo : (state, action) =>{
            const todo = {
                id: Date.now(),
                text : action.payload.text,
                completed: false,
                deadline: action.payload.deadline

            }
            state.todos.push(todo)
         },
         deleteTodo : (state, action) =>{
            state.todos = state.todos.filter((todo) => 
                    todo.id !== action.payload.id)
            console.log(action.payload)
         },
         toggleTodo : (state, action) =>{
         state.todos = state.todos.map((todo) =>
         todo.id === action.payload.id
         ? { ...todo, completed: !todo.completed } 
         : todo 
);
        
         }
    }
})

export const {addTodo, deleteTodo, toggleTodo} = todoSlice.actions

export default todoSlice.reducer
