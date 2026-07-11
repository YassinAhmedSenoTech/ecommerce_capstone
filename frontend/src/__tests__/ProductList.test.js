import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ProductList from '../components/ProductList';
import { setupServer } from 'msw/node';
import { handlers } from '../mocks/handlers';

const mockApiServer = setupServer(...handlers);

beforeAll(() => mockApiServer.listen());
afterEach(() => mockApiServer.resetHandlers());
afterAll(() => mockApiServer.close());

describe('ProductList UI Component', () => {
  
  it('should display products properly after loading screen clears', async () => {
    render(<ProductList />);

const firstProduct = await screen.findByText(/Mechanical Gaming Keyboard/i);
const secondProduct = await screen.findByText(/Ergonomic Wireless Mouse/i);
    
    expect(firstProduct).toBeInTheDocument();
    expect(secondProduct).toBeInTheDocument();
  });

});