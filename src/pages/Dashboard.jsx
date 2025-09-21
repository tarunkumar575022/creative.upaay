import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Column from '../components/Column';
import FilterBar from '../components/FilterBar';
import { moveTask } from '../redux/actions/tasksActions';
export default function Dashboard() {
const dispatch = useDispatch();
const tasks = useSelector((state) => state.tasksState.tasks);
const handleMoveTask = (id, status) => {
dispatch(moveTask(id, status));
};
return (
<div className="p-6">
<h1 className="text-3xl font-bold mb-4">Creative Upaay Dashboard</h1>
<FilterBar />
<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
<Column title="To Do" tasks={tasks.filter(t => t.status === 'todo')}
onMove={handleMoveTask} status="todo" />
<Column title="In Progress" tasks={tasks.filter(t => t.status ===
'inprogress')} onMove={handleMoveTask} status="inprogress" />
<Column title="Done" tasks={tasks.filter(t => t.status === 'done')}
onMove={handleMoveTask} status="done" />
</div>
</div>
);
}
