describe('Sales & CRM Module System Test', () => {
  before(() => {
    cy.visit('/login');
    cy.get('input[type="email"], input[name="email"]').first().type('admin@erp.com');
    cy.get('input[type="password"], input[name="password"]').first().type('password123');
    cy.get('button').contains(/login|sign in|submit/i).click();
    cy.url().should('include', '/app');
  });

  it('Visits all Sales & CRM routes and loads successfully', () => {
    const routes = [
      '/app/sales/dashboard',
      '/app/sales/orders',
      '/app/sales/reports',
      '/app/sales/attendance',
      '/app/crm/dashboard',
      '/app/crm/customers',
      '/app/crm/complaints',
      '/app/crm/reports',
      '/app/crm/attendance'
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
