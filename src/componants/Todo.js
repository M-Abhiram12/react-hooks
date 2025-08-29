import React, {useState} from 'react'
import { ACTIONS } from './UseReducer';

export default function Todo({todo, dispatched}) {
  const [edit, setEdit] = useState(false);
  const [todoEdit, setTodoedit] = useState(todo.name);

function toggletodo(e) {
    e.preventDefault();
    dispatched({type:ACTIONS.TOGGLE_TODO, payload: {id: todo.id}})
}

function deleteTodo(e) {
   e.preventDefault();
   dispatched({type:ACTIONS.DELETE_TODO, payload: {id: todo.id}})
}

function SaveTodo(e){
  e.preventDefault();
  console.log('hit');
  dispatched({type:ACTIONS.EDIT_TODO, payload: {id: todo.id, todoEdit: todoEdit}});
  setEdit(false);
  //console.log({type:ACTIONS.EDIT_TODO, payload: {id: todo.id, todoEdit: todoEdit}});
}

  return (
    <div className='py-2'>
      {edit ? 
       <span className='col px-1 w-50'>
       <input type="text" value={todoEdit}
        onChange={(e) => setTodoedit(e.target.value)}
       />
       </span> :
       <span className='col px-1 w-50'
       style={{color: todo.complete ? '#ccc' : '#000'}}
       >{todo.name}
       </span>
      }      
      <span className='col'>
        <button className='btn btn-secondary'
        onClick={toggletodo}
        >toggle</button>
        <button className='btn btn-secondary mx-1'
        onClick={deleteTodo}
        >Delete</button>
        {edit ? 
        <button className='btn btn-secondary mx-1'
        onClick={SaveTodo}
        >Save</button>
         :     
        <button className='btn btn-secondary mx-1'
        onClick={(e) => {e.preventDefault(); setEdit(true)}}
        >Edit</button>
        }
        
        
      </span>
    </div>
  )
}
