const request = require('supertest');
const app = require('../app'); 

describe('Products Endpoints Integration', () => {
  
  it('should fetch the list of products successfully with correct headers', async () => {
    const response = await request(app)
      .get('/api/products')
      .expect(200);

    expect(response.headers['content-type']).toMatch(/json/);
    
    expect(Array.isArray(response.body)).toBe(true);
  });

});