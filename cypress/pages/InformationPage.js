class InformationPage {

  elements = {
        genre :()=>cy.get("#id_gender1"),
        password :()=>cy.get("#password"),
        birthDay :()=>cy.get("#days"),
        birthMonth :()=>cy.get("#months"),
        birthYear :()=>cy.get("#years"),
        newsletter :()=>cy.get("#newsletter"),
        optin :()=>cy.get("#optin"),
        firstName :()=>cy.get("#first_name"),
        lastName :()=>cy.get("#last_name"),
        company :()=>cy.get("#company"),
        address :()=>cy.get("#address1"),
        country :()=>cy.get("#country"),
        state :()=>cy.get("#state"),
        city :()=>cy.get("#city"),
        zipCode :()=>cy.get("#zipcode"),
        mobile :()=>cy.get("#mobile_number"),
        createAccount :()=>cy.get('[data-qa="create-account"]'),
        accountCreated :()=>cy.contains("b", "Account Created!"),
        contunieButton :()=>cy.get('[data-qa="continue-button"]'),
    }

    fillAccountInformation(user) {
        this.elements.genre().check({ force: true });
        this.elements.password().type(user.password);
        this.elements.birthDay().select(user.birthDay);
        this.elements.birthMonth().select(user.birthMonth);
        this.elements.birthYear().select(user.birthYear);
        this.elements.newsletter().check({ force: true });
        this.elements.optin().check({ force: true });
        this.elements.firstName().type(user.firstName);
        this.elements.lastName().type(user.lastName);
        this.elements.company().type(user.company);
        this.elements.address().type(user.address);
        this.elements.country().select(user.country);
        this.elements.state().type(user.state);
        this.elements.city().type(user.city);
        this.elements.zipCode().type(user.zipCode);
        this.elements.mobile().type(user.mobile);
        this.elements.createAccount().click();
  }
    verifAccountCreated() {
    this.elements.accountCreated().should("be.visible");
  }
    clickcontunieButton(){
        this.elements.contunieButton().click();
    }
}

export default new InformationPage()