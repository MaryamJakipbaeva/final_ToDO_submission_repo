import {expect} from 'chai'

//here is heren 
describe('GET Tasks', () =>{
  it ('should get all tasks', async () => {
    const response = await fetch('http://localhost:3001/')
    const data = await response.json()


    expect(response.status).to.equal(200)
    expect(data).to.be.an('array').that.is.not.empty
    expect(data[0]).to.include.all.keys('id', 'description')
  })
})

describe('POST Create Task', () =>{
  it ('should create a new task', async () => {
    const response = await fetch(base_url + 'create', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ description: 'New Task from Test' })
    })
    const data = await response.json()

    expect(response.status).to.equal(200)
    expect(data).to.be.a('object')
    expect(data).to.have.property('id')
    
  }
    )