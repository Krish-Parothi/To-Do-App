import React from "react";

import Header from "./components/Header";
import TodoItem  from "./components/TodoItem";
import Button  from "./components/Button";
import Counter from "./components/Counter"
import CounterComponent from "./components/CounterComponent"

import './style.css'

const App = () => {
  return (
    <div className="todo-container">
      <CounterComponent />
      <Header header="Todoie App" />
      <TodoItem text = "Study"/>
      <TodoItem completed = {true} text = "Eat"/>
      <TodoItem text = "Sleep"/>
      <TodoItem text = "Dance"/>
      <TodoItem text = "Swimming"/>
      <Button />
      <Counter />
    </div>
  );
};

export default App;