export const addTask = (task) => ({ type: 'ADD_TASK', payload: task });
export const updateTask = (task) => ({ type: 'UPDATE_TASK', payload: task });
export const deleteTask = (id) => ({ type: 'DELETE_TASK', payload: id });
export const moveTask = (id, status) => ({ type: 'MOVE_TASK', payload: { id,
status } });
