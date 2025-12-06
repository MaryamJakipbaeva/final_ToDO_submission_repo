import {useEffect, useState} from 'react';
import './Home.css';
import axios from 'axios';
import Row from '../components/Row';
import {useUser} from '../context/useUser';

const url = 'http://localhost:3001'

function Home() {
  const {user} = useUser();
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);

  // Debug: check user authentication state
  console.log('Current user:', user);
  console.log('User token:', user?.token);

  useEffect(() => {
    // Check if user is authenticated before fetching tasks
    if (!user || !user.token) {
      console.log('User not authenticated, skipping task fetch');
      return;
    }

    const headers = { headers: { Authorization: user.token } };
    
    axios.get(`${url}/tasks`, headers)
      .then(response => {
        console.log('ACTUAL API RESPONSE:', response.data);
        if (response.data) {
          setTasks(response.data);
        } else {
          setTasks([]);
        }
      })
      .catch(error => {
        console.error('Fetch error:', error);
        alert(error.response?.data?.error || 'Failed to fetch tasks');
        setTasks([]);
      });
  }, [user]); // Add user as dependency

  const addTask = () => {
    // Check if user is authenticated
    if (!user || !user.token) {
      alert('Please sign in first!');
      return;
    }

    // Check if task is empty
    if (!task.trim()) {
      alert('Please enter a task');
      return;
    }

    const headers = { headers: { Authorization: user.token } };

    // CORRECTED: Headers should be the THIRD argument for axios.post
    axios.post(`${url}/tasks/create`, {
      description: task
    }, headers)
    .then(response => {
      // Add the new task to the list
      setTasks([...tasks, { id: response.data.id, description: task }]);
      setTask(''); // Clear input
    }).catch(error => {
      alert(error.response?.data?.error || 'Failed to add task');
    });
  };

  const deleteTask = (id) => {
    // Check if user is authenticated
    if (!user || !user.token) {
      alert('Please sign in first!');
      return;
    }

    const headers = { headers: { Authorization: user.token } };

    // CORRECTED: Headers should be the SECOND argument for axios.delete
    axios.delete(`${url}/tasks/delete/${id}`, headers)
    .then(response => {
      // Remove the deleted task from the list
      const withoutRemoved = tasks.filter((item) => item.id !== id);
      setTasks(withoutRemoved);
    }).catch(error => {
      alert(error.response?.data?.error || 'Failed to delete task');
    });
  };

  return (
    <div id="container">
      <h1>Todos</h1>
      <form>
        <input 
          placeholder='Add new task'
          value={task || ''} // Fixed: add fallback to prevent uncontrolled input
          onChange={e => setTask(e.target.value)}
          onKeyDown={e => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addTask();
            }
          }}
        />
      </form>
      <ul>
        {tasks && tasks.length > 0 ? (
          tasks.map(item => (
            <Row key={item.id} item={item} deleteTask={deleteTask} />
          ))
        ) : (
          <li>No tasks yet!</li>
        )}
        // Add this debug line to see what's in tasks
          {console.log('Tasks array:', tasks)}
      </ul>
      {/* Optional: Show authentication status */}
      {(!user || !user.token) && (
        <p style={{ color: 'red', marginTop: '20px' }}>
          Note: You need to be signed in to add or delete tasks.
        </p>
      )}
    </div>
  );
}

export default Home;