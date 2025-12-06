import {useState} from 'react';
import './App.css';

function App() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState([])
  return (
    <div id="container">
      <h1>Todos</h1>
      <form>
        <input placeholder='Add new task'
        
        />
      </form>
      <ul>

        </ul>
    </div>
   
  );
}

export default App;
