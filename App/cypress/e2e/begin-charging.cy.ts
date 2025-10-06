/// <reference types="cypress" />

function login(email: string, password: string) {
  cy.contains("Log In").click();
  cy.get("#email").type(email);
  cy.get("#password").type(password);
  cy.contains("Log in").click();
  cy.url().should("not.include", "/login");
}

function beginCharging() {
  cy.contains("Find charger").click();
  cy.contains("List").click();

  const findAndClickAvailable = () => {
    cy.get("div").then(($items) => {
      const availableItem = $items.toArray().find((item) => {
        const text = item.textContent;
        if (text?.includes("available")) {
          const number = parseInt(text.match(/\d+/)?.[0] || "0");
          return number > 0;
        }
        return false;
      });

      if (availableItem) {
        cy.wrap(availableItem).click();
      } else {
        cy.wait(500).then(findAndClickAvailable); // retry after 500ms
      }
    });
  };

  findAndClickAvailable();
}

describe("Invoice button should be enabled after login", () => {
  it("should enable invoice after login", () => {
    cy.visit("http://localhost:5173");
    login("admin", "test123");
    beginCharging();
    cy.contains("Invoice").should("be.enabled");
  });
});

describe("Invoice button should be disabled", () => {
  it("should disable invoice when not logged in", () => {
    cy.visit("http://localhost:5173");
    beginCharging();

    cy.contains("Invoice").should("be.disabled");
  });
});

describe("Book Charger button should be enabled after login and choosing a charger and a payment method", () => {
  it("should enable book charger after login", () => {
    cy.visit("http://localhost:5173");
    login("admin", "test123");
    beginCharging();
    // Select the first available option
    cy.get("select option:not(:disabled)").then(($options) => {
      const availableOption = $options
        .toArray()
        .find((opt) => opt.textContent?.includes("available"));
      if (availableOption) {
        cy.get("select").select((availableOption as HTMLOptionElement).value);
      } else {
        throw new Error("No available option found");
      }
    });
    cy.contains("Invoice").click();
    cy.contains("Book Charger").should("be.enabled");
  });
});


describe("Book Charger button should be disabled after choosing a charger and a payment method", () => {
  it("should enable book charger after login", () => {
    cy.visit("http://localhost:5173");
    beginCharging();
    // Select the first available option
    cy.get("select option:not(:disabled)").then(($options) => {
      const availableOption = $options
        .toArray()
        .find((opt) => opt.textContent?.includes("available"));
      if (availableOption) {
        cy.get("select").select((availableOption as HTMLOptionElement).value);
      } else {
        throw new Error("No available option found");
      }
    });
    cy.contains("Card").click();
    cy.contains("Book Charger").should("be.disabled");
  });
});


