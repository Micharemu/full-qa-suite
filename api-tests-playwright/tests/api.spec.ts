import { test, expect } from '@playwright/test';

test('Login API returns token', async ({ request }) => {
  const response = await request.post('http://localhost:3000/login', {
    data: {
      username: 'admin',
      password: 'admin123'
    }
  });

  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(body.token).toBeDefined();
});
