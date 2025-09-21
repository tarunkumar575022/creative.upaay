import React from 'react';
export default function TaskCard({ task, onMove }) {
return (
<div className="bg-white p-3 rounded-lg shadow">
<h4 className="font-bold">{task.title}</h4>
<p className="text-sm text-gray-600">{task.desc}</p>
<div className="flex justify-between items-center mt-2">
<span className="text-xs px-2 py-1 bg-blue-100 text-blue-700
rounded">{task.priority}</span>
<select
className="text-sm border rounded px-2 py-1"
value={task.status}
onChange={(e) => onMove(task.id, e.target.value)}
>
<option value="todo">To Do</option>
<option value="inprogress">In Progress</option>
<option value="done">Done</option>
</select>
</div>
</div>
)
}


