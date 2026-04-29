describe('Inventory & Manufacturing Module System Test', () => {
  before(() => {
    cy.visit('/login');
    cy.get('input[type="email"], input[name="email"]').first().type('admin@erp.com');
    cy.get('input[type="password"], input[name="password"]').first().type('password123');
    cy.get('button').contains(/login|sign in|submit/i).click();
    cy.url().should('include', '/app');
  });

  it('Visits all Inventory & Manufacturing routes and loads successfully', () => {
    const routes = [
      '/app/inventory/dashboard',
      '/app/inventory/products',
      '/app/inventory/raw-materials',
      '/app/inventory/finished-products',
      '/app/inventory/others',
      '/app/inventory/attendance',
      '/app/inventory/reports',
      '/app/manufacturing/dashboard',
      '/app/manufacturing/orders',
      '/app/manufacturing/attendance',
      '/app/manufacturing/reports'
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
