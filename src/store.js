
import { configureStore } from '@reduxjs/toolkit';
import TaskReducer from './Taskslice.js';

const store=configureStore({
    reducer: {
        task:TaskReducer    
    }})

    export default store;