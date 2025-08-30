class ForgotPasswordPage {
    usernameInput = 'input[name="username"]';
    resetButton = 'button[type="submit"]';
    successMessage = '.oxd-text--h6';

    visit() {
        cy.visit('/web/index.php/auth/requestPasswordResetCode');
    }

    enterUsername(username) {
        cy.get(this.usernameInput).type(username);
    }

    clickReset() {
        cy.get(this.resetButton).click();
    }
}

export default new ForgotPasswordPage();
