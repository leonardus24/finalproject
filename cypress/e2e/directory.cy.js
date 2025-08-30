import LoginPage from '../pages/loginPage';
import DashboardPage from '../pages/dashboardPage';
import DirectoryPage from '../pages/directoryPage';

describe('Dashboard Directory Feature', () => {
    it('Navigate to Directory', () => {
        LoginPage.visit();
        LoginPage.enterUsername('Admin');
        LoginPage.enterPassword('admin123');
        LoginPage.clickLogin();

        cy.url().should('include', '/dashboard');

        cy.intercept('GET', '**/directory/**').as('directoryRequest');

        DashboardPage.clickDirectory();

        cy.wait('@directoryRequest');

        DirectoryPage.verifyDirectoryPage();
    });
});
