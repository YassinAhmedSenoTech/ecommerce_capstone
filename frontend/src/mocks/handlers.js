import { http, HttpResponse } from 'msw';

export const handlers = [
  http.get('*/api/products', () => {
    return HttpResponse.json([
      { id: 101, name: 'Mechanical Gaming Keyboard', price: 59.99 },
      { id: 102, name: 'Ergonomic Wireless Mouse', price: 34.50 }
    ]);
  }),
];