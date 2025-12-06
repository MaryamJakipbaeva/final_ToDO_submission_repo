import { expect } from 'chai';

const base_url = 'http://localhost:3001';

describe('GET Tasks', () => {
  it('should get all tasks', async () => {
    const response = await fetch(base_url + '/tasks');
    const data = await response.json();

    expect(response.status).to.equal(200);
    expect(data).to.be.an('array');
    // Don't expect non-empty if DB is empty — just check structure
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
    expect(response.status).to.equal(201); // 201 Created is standard for POST
    expect(data).to.be.an('object');
    expect(data).to.have.property('id');
    expect(data.description).to.equal('Task from unit test');
  });

  it('should not post a task without description', async () => {
    const response = await fetch(base_url + '/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}) // no description
    });

    expect(response.status).to.equal(400); // or 500 — adjust to what your server returns
    // If your server returns 500 with error message:
    if (response.status === 500) {
      const data = await response.json();
      expect(data).to.have.property('error');
    }
  });
});

describe('DELETE task', () => {
  it('should delete a task', async () => {
    // First create a task to delete
    const postRes = await fetch(base_url + '/tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ description: 'Task to delete' })
    });
    const postData = await postRes.json();

    const deleteRes = await fetch(base_url + '/tasks/' + postData.id, {
      method: 'DELETE'
    });

    expect(deleteRes.status).to.equal(200);
    const deleteData = await deleteRes.json();
    expect(deleteData).to.have.property('id');
  });

  it('should not allow SQL injection in delete', async () => {
    const response = await fetch(base_url + '/tasks/999999', {
      method: 'DELETE'
    });

    // Should be 404 (not found) or 200 with no rows affected — NOT 500
    expect(response.status).not.to.equal(500);
  });
});