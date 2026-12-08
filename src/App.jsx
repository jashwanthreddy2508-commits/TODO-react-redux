import { useState } from 'react'
import { useDispatch,useSelector} from 'react-redux';
import { addTask, deletetask, updateTask, toggleTask } from './Taskslice.js';


function App() {

const [inputValue, setInputValue] = useState('')
const [editid,setEditid] = useState(null);
const [editValue,setEditValue] = useState('')
const [filter, setFilter] = useState('all');

const dispatch = useDispatch()
const tasks = useSelector((state) => state.task.tasks)

const handleAddTask = () => {
  if (inputValue.trim() === '') {
    alert('Please enter a task');
    return;
  }
  dispatch(addTask({text:inputValue,time:new Date().toLocaleString(), completed:false}));
  setInputValue('');
};

const handleDeleteTask=(index)=>{
  dispatch(deletetask(index))
  if (editid === index) {
    setEditid(null);
    setEditValue('');
  } else if (editid !== null && index < editid) {
    setEditid(editid - 1);
  }
}

const handleSaveTask=()=>{

  const updatedTask = editValue.trim();
  if (updatedTask === '') {
    alert('Please enter a task');
    return;
  }
  dispatch(updateTask({ index: editid, task: updatedTask }));
  setEditid(null);
  setEditValue('');
}

const handleEditTask=(index)=>{
  setEditid(index);
  setEditValue(tasks[index].text);
}

const filteredTasks = tasks.filter((task) => {
  if (filter === 'completed') {
    return task.completed=== true;
  }
  else if (filter === 'incomplete') {
    return task.completed === false;
  }
  return true;
});

  return (
    <>
    
     <input type="text" value={inputValue} onChange={(e)=>setInputValue(e.target.value)} placeholder="Add a task" />
     <button onClick={handleAddTask}>+</button>
     <nav>
      <button onClick={() => setFilter('all')}>All</button>
      <button onClick={() => setFilter('completed')}>Completed</button>
      <button onClick={() => setFilter('incomplete')}>Incomplete</button>
    </nav>
     {filteredTasks.length > 0 && (
       <ul>
         {filteredTasks.map((task, index) => (
          
          editid===index ? (
            <li key={index}>
              <input type="text" value={editValue} onChange={(e) => setEditValue(e.target.value)} />
              <button onClick={handleSaveTask}>Save</button>
            </li>
          ):(

           <li key={index}>
           <label className="task-label">
             <input
               className="task-checkbox"
               type="checkbox"
               checked={task.completed}
               onChange={() => dispatch(toggleTask(index))}
             />
             <span className={task.completed ? 'task-text task-completed' : 'task-text'}>{task.text}</span><span>{task.time}</span>
           </label>
           <button onClick= {() => handleDeleteTask(index)}>Delete</button>
          <button onClick={() => handleEditTask(index)}>Edit</button>
           </li>
          )
         ))}
         

       </ul>
     )}
    </>
  )
}

export default App
