class DirectoryPage {
    headerTitle = '.oxd-text--h6';

    verifyDirectoryPage() {
        cy.get(this.headerTitle).should('contain', 'Directory');
    }
}

export default new DirectoryPage();
