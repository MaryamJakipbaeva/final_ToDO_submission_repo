import { intitializeTestDb } from './helpers/test.js'
import { expect } from 'chai'


const base_url = 'http://localhost:3001/'

describe('GET Tasks', () => {
  before(() => {
    intitializeTestDb()
  })
    it ('should get all tasks', async () => {
        const response = await fetch('http://localhost:3001/tasks')
        const data = await response.json()

        expect(response.status).to.equal(200)
        expect(data).to.be.an('array') // Always an array (empty or with tasks)
        // Only check keys if array has items
        if (data.length > 0) {
            expect(data[0]).to.include.all.keys('id', 'description')
        }
    })
})

describe('POST task', () => {
  const email = 'post@foo.com'
  const password = 'post123'
  insertTestUser(email, password)
  const token = getToken(email)
    it ('should post a task', async () => {
        const response = await fetch(base_url + 'tasks/create', {
            method: 'post',
            headers: {
                'Content-Type': 'application/json',
                Authorization: token
            },
            body: JSON.stringify({ 'description': 'Task from unit test' })
        })

        const data = await response.json()
        expect(response.status).to.equal(201)
        expect(data).to.be.an('object')
        expect(data).to.include.all.keys('id', 'description') // Add 'description' key
    })

    it ('should not post a task without description', async () => {
        const response = await fetch(base_url + 'tasks/create', {
            method: 'post',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ 'description': null })
        })

        const data = await response.json()
        expect(response.status).to.equal(400) // Should be 400, not 500
        expect(data).to.be.an('object')
        expect(data).to.include.all.keys('error')
    })
})

describe('DELETE task', () => {
    // First create a task to delete
    const email = 'delete' + Date.now() + '@foo.com'
    const password = 'delete123'
    let token
    let taskId;
    
    before(async () => {
        // Create a task to delete
        const response = await fetch(base_url + 'tasks/create', {
            method: 'post',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 'description': 'Task to delete' })
        });
        const data = await response.json();
        taskId = data.id;
    });

    it ('should delete a task', async () => {
        const response = await fetch(base_url + 'tasks/delete/' + taskId, {
            method: 'delete'
        })
        const data = await response.json()
        
        expect(response.status).to.equal(200)
        expect(data).to.be.an('array') // Your endpoint returns array
        // If you want object, change your endpoint or test
    })

    it ('should not delete a task with SQL injection', async () => {
        const response = await fetch(base_url + 'tasks/delete/id=0 or id > 0', {
            method: 'delete'
        })

        const data = await response.json()
        expect(response.status).to.equal(500) // or 400 for bad request
        expect(data).to.be.an('object')
        expect(data).to.include.all.keys('error')
    })
})

describe('POST register', () => {
    const email = 'register' + Date.now() + '@foo.com' // Unique email
    const password = 'register123'
    
    it ('should register with valid email and password', async() => {
        const response = await fetch(base_url + 'user/register', {
            method: 'post',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({'email': email, 'password': password})
        })
        const data = await response.json()
        console.log('Register response:', data); // For debugging
        
        if (response.status !== 201) {
            console.error('Registration failed:', data);
        }
        
        expect(response.status).to.equal(201, data.error || 'Expected 201 Created')
        expect(data).to.be.an('object')
        expect(data).to.include.all.keys('id', 'email')
    })
})

describe('POST login', () => {
    const email = 'login@foo.com'
    const password = 'login123'
    insertTestUser(email, password)
    it ('should login with valid credentials', async() => {
        const response = await fetch(base_url + '/user/login', {
            method: 'post',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({'email': email, 'password': password})
        })
        const data = await response.json()
        expect(response.status).to.equal(200, data.error)
        expect(data).to.be.an('object')
        expect(data).to.include.all.keys('id', 'email', 'token')
    })
})