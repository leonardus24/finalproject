import ForgotPasswordPage from '../pages/forgotPasswordPage';

describe('Forgot Password Feature', () => {
    it('Request reset password', () => {
        ForgotPasswordPage.visit();
        ForgotPasswordPage.enterUsername('Admin');
        ForgotPasswordPage.clickReset();

        cy.get(ForgotPasswordPage.successMessage)
          .should('contain.text', 'Reset Password');
    });
});
