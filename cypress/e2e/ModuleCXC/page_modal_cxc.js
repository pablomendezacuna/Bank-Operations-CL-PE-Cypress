function modal_cxc (currency) {

    cy.log('Label validation in modal');
        
    cy.wait(8000);
    cy.get('#btn_bo_subheader_add').click();
    cy.wait(8000);
    cy.get('.col-lg-4 > :nth-child(1) > .form-check-label').should('have.text','Operation');
    cy.get('.col-lg-4 > :nth-child(2) > .form-check-label').should('have.text','RG');
    cy.get(':nth-child(3) > .form-check-label').should('have.text','OTHER');
      
    var labels = ['Account Type', 'Account Description', 'Operation Number', 'Document Number', 'Document Type', 'Amount', 'Product', 'Tax', 'Retention', 'Net'];
    
    if(currency == 'USD' || currency == 'PEN') {
        labels.push('Assignor RUC', 'Acceptor RUC', 'Assignor Name', 'Acceptor Name', 'Currency');
    } else {
        labels.push('Client Rut', 'Debtor Rut', 'Client Name', 'Debtor Name');
    }

    for (var i = 0; i < labels.length; i++) {
        cy.get('.col-form-label').should('contain', labels[i]);
    };     
};

module.exports = { modal_cxc };