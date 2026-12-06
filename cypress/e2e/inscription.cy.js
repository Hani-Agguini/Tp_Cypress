import HomePage from "../pages/HomePage";
import SignupPage from "../pages/SignupPage";
import InformationPage from "../pages/InformationPage";
import { faker } from "@faker-js/faker";

describe("Gestion de l'inscription client", () => {

  beforeEach(() => {
    cy.fixture("user").as("userData");
    cy.visit("https://automationexercise.com/")
    HomePage.click_Login()
  });

  it("INS-001- créer un compte avec des informations valides", { tags: ['@smoke','@regression']  }, function () {

    cy.url().should("include",'/login')
    const uniqueEmail = `qa.${Date.now()}@example.com`;
    // const uniqueEmail = `hani@example.com`;
    SignupPage.setNameEmail(
        this.userData.newUser.name,
        uniqueEmail
    );

    SignupPage.clickSubmitSignup();

    InformationPage.fillAccountInformation(
        this.userData.newUser,
        uniqueEmail
    );
    InformationPage.verifAccountCreated();
    cy.url().should("include",'/account_created')
    InformationPage.clickcontunieButton();

    HomePage.shouldBeLoggedInAs(this.userData.newUser.name)

    HomePage.deleteAccount()
});

  it("INS-002- refuser une adresse e-mail déjà utilisée", { tags: '@regression' }, function () {
    
    cy.url().should("include",'/login')

    SignupPage.setNameEmail(
        this.userData.existingUser.name,this.userData.existingUser.email
    );
    SignupPage.clickSubmitSignup();
    SignupPage.emailalreadyexists().should('be.visible');
  });

  it("INS-003- empêcher l'envoi d'une adresse e-mail au format invalide", { tags: ['@smoke'] }, function () {
    cy.url().should("include",'/login')

    SignupPage.setNameEmail(
    this.userData.existingUser.name,"adresse-invalide"
    );

    SignupPage.elements.email().then(($input) => {
      expect($input[0].checkValidity()).to.eq(false);
    });

    SignupPage.clickSubmitSignup()

    SignupPage.elements.email().then(($input) => {
      expect($input[0].checkValidity()).to.eq(false);
    });
  });

});
