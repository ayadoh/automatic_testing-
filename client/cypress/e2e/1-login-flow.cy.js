describe('Login User Flow', () => {
  it('Should successfully load the login page, submit credentials, and redirect to the application', () => {
    // Navigate to base URL (automatically uses /login due to React Router redirect)
    cy.visit('/login');

    // Wait for inputs to render
    cy.get('input').should('be.visible');

    // Find the email input. Best practice without knowing exact ID is finding by type or placeholder
    cy.get('input[type="email"], input[name="email"]')
      .first()
      .clear()
      .type('admin@erp.com');

    // Find password input
    cy.get('input[type="password"], input[name="password"]')
      .first()
      .clear()
      .type('password123');

    // Find and click the login button
    cy.get('button[type="submit"], button')
      .contains(/login|sign in|submit/i)
      .click();

    // Verify successful login by checking the URL changed to the protected app route
    // The app redirects to /app or /app/dashboard based on App.js
    cy.url().should('include', '/app');
    
    // Ensure the page successfully rendered the dashboard/layout without crashing
    cy.get('body').should('be.visible');
    
    // Log the action for our terminal table
    cy.task('logAction', {
      action: 'Submit Login Form',
      inputs: 'admin@erp.com, password123',
      result: 'Logged In & Redirected to /app',
      status: 'PASS'
    });
  });
});
