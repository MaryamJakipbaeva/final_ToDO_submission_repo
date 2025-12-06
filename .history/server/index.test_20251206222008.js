import {initializeTestDb, insertTestUser, getToken} from './helpers/test.js'
import { expect } from 'chai'


const base_url = 'http://localhost:3001/'

describe('GET Tasks', () => {
  before(() => {
    initializeTestDb()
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
                'Content-Type': 'application/json',
                'Authorization': token
            },
            body: JSON.stringify({ 'description': null })
        })

        const data = await response.json()
        expect(response.status).to.equal(400) // Should be 400, not 500
        expect(data).to.be.an('object')
        expect(data).to.include.all.keys('error')
    })


    it ('should not post a task with zero length descriptions', async () => {
        const response = await fetch(base_url + 'tasks/create', {
            method: 'post',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': token
            },
            body: JSON.stringify({ 'description': '' })
        })

        const data = await response.json()
        expect(response.status).to.equal(400) // Should be 400, not 500
        expect(data).to.be.an('object')
        expect(data).to.include.all.keys('error')
    })

    it('should not post a user with less than 8 character password',async () => {
    const email = 'register@foo.com'
    const password = 'short1'
    const response = await fetch(base_url + '/user/register',{
    method: 'post',
    headers: {
    'Content-Type':'application/json'
    },
    body: JSON.stringify({'email':email,'password':password})
    })
    const data = await response.json()
    expect(response.status).to.equal(400,data.error)
    expect(data).to.be.an('object')
    expect(data).to.include.all.keys('error')
    })
})

describe('DELETE task', () => {
    const email = 'delete' + Date.now() + '@foo.com'
    const password = 'delete123'
    let token
    let taskId
    
    // Insert test user, get token, and create a task
    before(async () => {
        // Register user
        await fetch(base_url + 'user/register', {
            method: 'post',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        })
        
        // Login to get token
        const loginResponse = await fetch(base_url + 'user/login', {
            method: 'post',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        })
        const loginData = await loginResponse.json()
        token = loginData.token
        
        // Create a task to delete (using the same token)
        const taskResponse = await fetch(base_url + 'tasks/create', {
            method: 'post',
            headers: { 
                'Content-Type': 'application/json',
                'Authorization': token 
            },
            body: JSON.stringify({ 'description': 'Task to delete' })
        })
        const taskData = await taskResponse.json()
        taskId = taskData.id
    })

    it ('should delete a task', async () => {
        const response = await fetch(base_url + 'tasks/delete/' + taskId, {
            method: 'delete',
            headers: {
                'Authorization': token
            }
        })
        const data = await response.json()
        
        expect(response.status).to.equal(200)
        expect(data).to.be.an('array')
    })

    it ('should not delete a task with SQL injection', async () => {
        const response = await fetch(base_url + 'tasks/delete/abc', {
            method: 'delete',
            headers: {
                'Authorization': token
            }
        })

        const data = await response.json()
        expect(response.status).to.be.oneOf([400, 404, 500])
        if (data && typeof data === 'object') {
            expect(data).to.include.all.keys('error')
        }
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