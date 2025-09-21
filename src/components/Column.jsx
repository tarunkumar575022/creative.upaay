// src/components/Column.jsx
import React from "react";
import TaskCard from "./TaskCard";

const Column = ({ title, tasks, onMove }) => {
  return (
    <div className="column">
      <h2 className="column-title">{title}</h2>
      <div className="column-tasks">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onMove={onMove} />
        ))}
      </div>
    </div>
  );
};

export default Column;
