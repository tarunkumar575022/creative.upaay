const initialState = {
tasks: [
{ id: '1', title: 'Design Header', desc: 'Create navbar and hero section',
status: 'todo', priority: 'High' },
{ id: '2', title: 'Setup Redux', desc: 'Configure store and reducers',
status: 'inprogress', priority: 'Medium' },
{ id: '3', title: 'Deploy App', desc: 'Deploy on Vercel', status: 'done',
priority: 'Low' }
],
};
export default function tasksReducer(state = initialState, action) {
switch (action.type) {
case 'ADD_TASK':
return { ...state, tasks: [...state.tasks, action.payload] };
case 'UPDATE_TASK':
return { ...state, tasks: state.tasks.map(t => t.id ===
action.payload.id ? { ...t, ...action.payload } : t) };
case 'DELETE_TASK':
return { ...state, tasks: state.tasks.filter(t => t.id !==
action.payload) };
case 'MOVE_TASK':
return { ...state, tasks: state.tasks.map(t => t.id ===
action.payload.id ? { ...t, status: action.payload.status } : t) };
default:
return state;
}
}
