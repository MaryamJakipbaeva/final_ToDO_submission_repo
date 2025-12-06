import { expect } from 'chai';

const base_url = 'http://localhost:3001';

describe('GET Tasks', () => {
  it('should get all tasks', async () => {
    const response = await fetch(base_url + '/tasks');
    const data = await response.json();

    expect(response.status).to.equal(200);
    expect(data).to.be.an('array');
    if (data.length > 0) {
      expect(data[0]).to.include.all.keys('id', 'description');
    }
  });
});

describe('POST task', () => {
  it('should post a task', async () => {
    const response = await fetch(base_url + '/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ description: 'Task from unit test' })
    });

    const data = await response.json();
    expect(response.status).to.equal(201);
    expect(data).to.be.an('object');
    expect(data).to.have.property('id');
  });

  it('should not post a task without description', async () => {
    const response = await fetch(base_url + '/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({})
    });

    expect(response.status).to.equal(500);   // as per professor's instructions
    const data = await response.json();
    expect(data).to.be.an('object');
    expect(data).to.have.property('error');
  });
});

describe('DELETE task', () => {
  it('should delete a task', async () => {
    // First create a task
    const postRes = await fetch(base_url + '/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ description: 'Delete me' })
    });
    const postData = await postRes.json();

    const deleteRes = await fetch(base_url + '/tasks/' + postData.id, {
      method: 'DELETE'
    });

    expect(deleteRes.status).to.equal(200);
    const deleteData = await deleteRes.json();
    expect(deleteData).to.have.property('id');
  });

  it('should not delete a task with SQL injection', async () => {
    const response = await fetch(base_url + '/tasks/id=0 or id > 0', {
      method: 'DELETE'
    });

    expect(response.status).to.equal(500);
    const data = await response.json();
    expect(data).to.be.an('object');
    expect(data).to.have.property('error');
  });
});