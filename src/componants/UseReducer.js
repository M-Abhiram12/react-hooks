import React, { useReducer, useState } from "react";
import Todo from "./Todo";

export const ACTIONS = {
  ADD_TODO: "add-todo",
  TOGGLE_TODO: "toggle-todo",
  DELETE_TODO: "delete-todo",
  EDIT_TODO: "edited-todo",
};

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    default:
      return state;
  }
}

function todoReducer(todos, action) {
  switch (action.type) {
    case ACTIONS.ADD_TODO:
      return [...todos, newTodo(action.payload.name)];
    case ACTIONS.TOGGLE_TODO:
      return todos.map((todo) => {
        if (todo.id === action.payload.id) {
          return { ...todo, complete: !todo.complete };
        }
        return todo;
      });
    case ACTIONS.DELETE_TODO:
      return todos.filter((todo) => todo.id !== action.payload.id);

    case ACTIONS.EDIT_TODO:
      return todos.map((todo) => {
        if (todo.id === action.payload.id) {
          return { ...todo, todoEdit: (todo.name = action.payload.todoEdit) };
        }
        return todo;
      });

    default:
      return todos;
  }
}

function newTodo(name) {
  return { id: Date.now(), name: name, complete: false, todoEdit: "" };
}

const UseReducer = () => {
  const [state, dispatch] = useReducer(reducer, { count: 0 });
  const [todos, dispatched] = useReducer(todoReducer, []);
  const [name, setName] = useState("");

  function Increment() {
    dispatch({ type: "increment" });
  }
  function Decrement() {
    dispatch({ type: "decrement" });
  }
  const handleSubmit = (e) => {
    e.preventDefault();
    if (name !== "") {
      dispatched({ type: ACTIONS.ADD_TODO, payload: { name: name } });
      setName("");
    } else {
      alert("Please enter a name");
    }
  };

  //console.log(todos)
  return (
    <>
      <div className="fluid-container px-4 py-5">
        <h4>UseReducer</h4>
        <div className="row">
          <div className="col">
            <button className="btn btn-secondary" onClick={Decrement}>
              {" "}
              -{" "}
            </button>
          </div>
          <div className="col mx-2">{state.count}</div>
          <div className="col">
            <button className="btn btn-secondary" onClick={Increment}>
              {" "}
              +{" "}
            </button>
          </div>
        </div>
        <div className="row mt-5">
          <div className="col">
            <h4>Add Todo's</h4>
            <form>
              <div className="row">
                <div className="col">
                  <input
                    type="text"
                    value={name}
                    className="form-control"
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="col">
                  <button
                    className="btn btn-primary"
                    type="submit"
                    onClick={handleSubmit}
                  >
                    Submit
                  </button>
                </div>
              </div>
              <div className="row">
                <div className="col">
                  {name}
                  {todos.map((todo) => {
                    return (
                      <Todo
                        key={todo.id}
                        todo={todo}
                        dispatched={dispatched}
                        name={name}
                      />
                    );
                  })}
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default UseReducer;
