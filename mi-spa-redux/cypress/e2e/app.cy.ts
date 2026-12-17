// Punto 9: Al menos 3 tests propios de Cypress para la aplicación Angular
describe('Pruebas E2E de mi-spa-redux', () => {
  beforeEach(() => {
    cy.visit('http://localhost:4200');
  });

  it('Test 1: Debe cargar la lista principal y mostrar los elementos iniciales', () => {
    cy.url().should('include', '/lista');
    cy.contains('Lista Reactiva con Redux').should('be.visible');
  });

  it('Test 2: Debe mostrar el mapa y permitir alternar la animación del panel', () => {
    cy.contains('Alternar animación y popover').click();
    cy.contains('abierto').should('be.visible');
  });

  it('Test 3: Debe incrementar los contadores de tracking tags al hacer click', () => {
    cy.contains('Registrar click de prueba').click();
    cy.contains('boton_prueba').should('be.visible');
    cy.contains('1').should('be.visible');
  });
});
