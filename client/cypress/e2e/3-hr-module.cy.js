describe('HR Module System Test', () => {
  before(() => {
    cy.visit('/login');
    cy.get('input[type="email"], input[name="email"]').first().type('admin@erp.com');
    cy.get('input[type="password"], input[name="password"]').first().type('password123');
    cy.get('button').contains(/login|sign in|submit/i).click();
    cy.url().should('include', '/app');
  });

  it('Visits all HR routes and loads successfully', () => {
    const routes = [
      '/app/hr/dashboard',
      '/app/hr/employees',
      '/app/hr/attendance',
      '/app/hr/attendance-report',
      '/app/hr/reports',
      '/app/hr/recruitment/applicants',
      '/app/hr/recruitment/applicants/new'
    ];

    routes.forEach(route => {
      cy.visit(route);
      cy.wait(500); // Give React time to render DOM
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
