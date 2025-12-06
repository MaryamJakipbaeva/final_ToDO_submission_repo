import {useEffect, useState} from 'react';
import './Home.css';
import axios from 'axios';
import Row from '../components/Row';
import {useUser} from '../context/useUser';

const url = 'http://localhost:3001'

function Home() {
  const {user} = useUser();
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState([])

 useEffect(() => {
  axios.get(`${url}/tasks`)
    .then(response => {
      console.log('Fetched data:', response.data);  // ← ADD THIS: Check console!
      if (response.data) {
        setTasks(response.data);  // Only set if data exists
      } else {
        setTasks([]);  // Set empty array if no data
      }
    })
    .catch(error => {
      console.error('Fetch error:', error);  // ← ADD THIS: See real error
      alert(error.response?.data?.error || 'Failed to fetch tasks');
      setTasks([]);  // Set empty array on error
    });
}, []);

  const addTask = () => {
    const headers = {headers:{Authorization: user.token}}

    axios.post(`${url}/tasks/create`, {
      description: task
    })
    .then(response => {
      setTasks([...tasks, {id:response.data.id,description:task}])
      setTask('')
    }).catch(error => {
      alert(error.response.data.error ? error.response.data.error : error)
    
  })
}

  const deleteTask = (id) =>{
    const headers = {headers:{Authorization: user.token}}
    axios.delete(`${url}/tasks/delete/${id}`)
    .then(response => {
      const withoutRemoved = tasks.filter((item) => item.id !== id)
    setTasks(withoutRemoved)
    }).catch(error => {
      alert(error.response.data.error ? error.response.data.error : error)
  })
  }

  return (
    <div id="container">
      <h1>Todos</h1>
      <form>
        <input placeholder='Add new task'
        value={task}
        onChange={e => setTask(e.target.value)}
        onKeyDown={e => {
          if (e.key === 'Enter') {
            e.preventDefault()
            addTask()
          }
        }}
        />
      </form>
      <ul>
  {tasks && tasks.length > 0 ? (
    tasks.map(item => (
      <li key={item.id}>
        {item.description}
        <button 
          className='delete-button' 
          onClick={() => deleteTask(item.id)}
        >
          Delete
        </button>
      </li>
    ))
  ) : (
    <li>No tasks yet!</li>
  )}
</ul>
    </div>
   
  );
}

export default Home;
