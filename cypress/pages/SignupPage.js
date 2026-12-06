class SignupPage {

  elements = {
    
        name :()=>cy.get('[data-qa="signup-name"]'),
        email :()=>cy.get('[data-qa="signup-email"]'),
        submitSignup :()=>cy.get('[data-qa="signup-button"]'),
        emailalreadyexists :()=>cy.contains("p","Email Address already exist!")
        
    }

  setNameEmail(name, email) {
    this.elements.name().clear().type(name);
    this.elements.email().clear().type(email);
  }
  clickSubmitSignup() {
    this.elements.submitSignup().click();
  }


  emailalreadyexists() {
    return this.elements.emailalreadyexists();
  }




}

export default new SignupPage()

