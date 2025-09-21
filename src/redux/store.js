import { createStore } from 'redux';
import rootReducer from './reducers';
const loadFromLocalStorage = () => {
try {
const data = localStorage.getItem('creativeUpaayState');
return data ? JSON.parse(data) : undefined;
} catch (e) {
return undefined;
}
};
const saveToLocalStorage = (state) => {
try {
localStorage.setItem('creativeUpaayState', JSON.stringify(state));

} catch (e) {
console.error(e);
}
};
const persistedState = loadFromLocalStorage();
const store = createStore(rootReducer, persistedState);
store.subscribe(() => saveToLocalStorage(store.getState()));
export default store;