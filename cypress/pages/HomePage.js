class HomePage {

  elements = {
        Login :()=>cy.get('a[href="/login"]')
    }

  click_Login() {
    this.elements.Login().click()
  }

  shouldBeLoggedInAs(name) {
    cy.contains("Logged in as").should("be.visible");
    cy.contains("Logged in as").should("contain.text", name);
  }

  
  deleteAccount() {
    cy.contains("a", "Delete Account").click();
    cy.contains("b", "Account Deleted!").should("be.visible");
    cy.get('[data-qa="continue-button"]').click();
  }

}

export default new HomePage()