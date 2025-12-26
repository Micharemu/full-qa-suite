describe('UI Automation - Login & Products', () => {
    beforeEach(() => {
      cy.visit('http://localhost:3000');
    });
  
    it('Login with valid credentials', () => {
      cy.request('POST', 'http://localhost:3000/login', {
        username: 'admin',
        password: 'admin123'
      }).then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('token');
      });
    });
  
    it('Fetch products', () => {
      cy.request('GET', 'http://localhost:3000/products')
        .its('status')
        .should('eq', 200);
    });
  });
  