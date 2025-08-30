import LoginPage from '../pages/loginPage';

describe('Login Feature', () => {
    it('Login dengan valid credentials', () => {
        cy.intercept('POST', '**/auth/validate').as('loginRequest');

        LoginPage.visit();
        LoginPage.enterUsername('Admin');
        LoginPage.enterPassword('admin123');
        LoginPage.clickLogin();

        cy.wait('@loginRequest');

        cy.url().should('include', '/dashboard');
    });

    it('Login dengan invalid credentials', () => {
        LoginPage.visit();
        LoginPage.enterUsername('WrongUser');
        LoginPage.enterPassword('WrongPass');
        LoginPage.clickLogin();

        cy.get(LoginPage.errorMessage).should('be.visible');
    });
});
