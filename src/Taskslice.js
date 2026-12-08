import {createSlice} from '@reduxjs/toolkit';

const initialState = {
    tasks: [],
    filter: 'all'
}
const Taskslice=createSlice({

    name:'task',
    initialState: initialState,
    reducers: {
        addTask: (state, action) => {
            state.tasks.push({
                text: action.payload.text,
                completed: action.payload.completed,
                time: action.payload.time
            });
        },
        deletetask:(state,action)=>{
            state.tasks = state.tasks.filter((task,index)=>index!==action.payload)
        },
        updateTask:(state,action)=>{
            const {index,task}=action.payload;
            if (state.tasks[index]) {
                state.tasks[index].text = task;
            }
        },
        toggleTask:(state,action)=>{
            const task = state.tasks[action.payload];
            if (task) {
                task.completed = !task.completed;
            }
        }
    }
})
export const {addTask, deletetask, updateTask, toggleTask, setFilter} = Taskslice.actions;
export default Taskslice.reducer;