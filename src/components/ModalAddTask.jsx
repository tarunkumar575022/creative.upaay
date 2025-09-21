import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Navbar from '../components/Navbar';
import FilterBar from '../components/FilterBar';
import Column from '../components/Column';
import ModalAddTask from '../components/ModalAddTask';
import { addTask, updateTask, deleteTask, moveTask, setFilters, resetFilters }
from '../redux/actions/tasksActions';
export default function Dashboard() {
const dispatch = useDispatch();
const { tasks, filters } = useSelector(state => state.tasksState);
const [modalOpen, setModalOpen] = useState(false);
const [editing, setEditing] = useState(null);
const openAdd = () => { setEditing(null); setModalOpen(true); };
const openEdit = (task) => { setEditing(task); setModalOpen(true); };
const closeModal = () => { setModalOpen(false); setEditing(null); };
const handleSave = (task) => {
if (editing) {
dispatch(updateTask(task));
} else {
dispatch(addTask(task));
}
};
const handleDelete = (id) => { if (window.confirm('Delete task?'))
dispatch(deleteTask(id)); };
const handleMove = (id, status) => dispatch(moveTask(id, status));
const handleFilterChange = (partial) => dispatch(setFilters(partial));
const handleResetFilters = () => dispatch(resetFilters());

const matchesFilters = (t) => {
if (filters.text && !`${t.title} ${t.desc}
`.toLowerCase().includes(filters.text.toLowerCase())) return false;
if (filters.category !== 'All' && t.category !== filters.category) return false;
if (filters.priority !== 'All' && t.priority !== filters.priority) return false;
// Due filter placeholder (requires dueDate field)
return true;
};
const todo = tasks.filter(t => t.status === 'todo' && matchesFilters(t));
const inprogress = tasks.filter(t => t.status === 'inprogress' &&
matchesFilters(t));
const done = tasks.filter(t => t.status === 'done' && matchesFilters(t));
return (
<div className="page">
<Navbar onAdd={openAdd} />
<main className="container">
<FilterBar filters={filters} onChange={(p)=>handleFilterChange(p)}
onReset={handleResetFilters} />
<section className="board">
<Column title="To Do" tasks={todo} onEdit={openEdit}
onDelete={handleDelete} onMove={handleMove} />
<Column title="In Progress" tasks={inprogress} onEdit={openEdit}
onDelete={handleDelete} onMove={handleMove} />
<Column title="Done" tasks={done} onEdit={openEdit}
onDelete={handleDelete} onMove={handleMove} />
</section>
</main>
<ModalAddTask open={modalOpen} onClose={closeModal} onSave={handleSave}
initial={editing} />
</div>
);
}
