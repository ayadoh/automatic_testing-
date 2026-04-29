describe('Finance & Purchasing Module System Test', () => {
  before(() => {
    cy.visit('/login');
    cy.get('input[type="email"], input[name="email"]').first().type('admin@erp.com');
    cy.get('input[type="password"], input[name="password"]').first().type('password123');
    cy.get('button').contains(/login|sign in|submit/i).click();
    cy.url().should('include', '/app');
  });

  it('Visits all Finance & Purchasing routes and loads successfully', () => {
    const routes = [
      '/app/finance/dashboard',
      '/app/finance/transactions',
      '/app/finance/expenses',
      '/app/finance/bank',
      '/app/finance/bank-accounts',
      '/app/finance/attendance',
      '/app/purchasing/dashboard',
      '/app/purchasing/orders',
      '/app/purchasing/reports',
      '/app/purchasing/attendance'
    ];

    routes.forEach(route => {
      cy.visit(route);
      cy.wait(500);
      cy.get('body').should('be.visible');
      cy.get('body').should('not.contain.text', 'Something went wrong');
      
      cy.task('logAction', {
        action: `Module Render`,
        inputs: `Navigated to ${route}`,
        result: `Component loaded independently`,
        status: 'PASS'
      });
    });
  });
});
