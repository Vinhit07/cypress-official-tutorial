describe('template spec', () => {
  it('passes', () => {
    cy.visit('http://localhost:3000/')
    cy.get('[data-test="hero-heading"]').contains("Testing Next.js Applications with Cypress")
  })
  it("the features on the homepage are correct", () => {
    cy.visit("http://localhost:3000")
  })
})