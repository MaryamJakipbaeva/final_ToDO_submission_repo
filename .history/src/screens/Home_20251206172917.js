import {useEffect, useState} from 'react';
import './Home.css';
import axios from 'axios';
describe('POST login', () => {
    const email = 'login@foo.com'
    const password = 'login123'
    
    before(async () => {
        await insertTestUser(email, password)
    })

    it ('should login with valid credentials', async() => {
        const url = base_url + 'user/login'
        console.log('\n=== DEBUGGING LOGIN TEST ===')
        console.log('Testing URL:', url)
        console.log('Email:', email)
        console.log('Password:', password)
        
        const response = await fetch(url, {
            method: 'post',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({'email': email, 'password': password})
        })
        
        console.log('Response status:', response.status)
        console.log('Response status text:', response.statusText)
        
        // Get response as text first
        const text = await response.text()
        console.log('Response length:', text.length)
        console.log('First 200 chars of response:', text.substring(0, 200))
        
        // Check if it's HTML
        if (text.includes('<!DOCTYPE') || text.includes('<html')) {
            console.error('ERROR: Server returned HTML instead of JSON!')
            console.error('This usually means:')
            console.error('1. 404 - Route not found')
            console.error('2. 500 - Internal server error')
            console.error('3. Express default error page')
            
            // Try to get more info from HTML
            const match = text.match(/<pre>(.*?)<\/pre>/s)
            if (match) {
                console.error('Error from HTML:', match[1])
            }
        }
        
        // Try to parse as JSON
        let data
        try {
            data = JSON.parse(text)
            console.log('Parsed JSON successfully:', data)
        } catch (e) {
            console.error('Failed to parse JSON:', e.message)
            throw new Error(`Server returned HTML error page. Status: ${response.status}. Check server logs.`)
        }
        
        expect(response.status).to.equal(200, data.error || 'Expected 200 OK')
        expect(data).to.be.an('object')
        expect(data).to.include.all.keys('id', 'email', 'token')
    })
})

const url = 'http://localhost:3001'

function Home() {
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

export default App;
