function create_cxc (rut_ruc_client, rut_ruc_debtor, account_type, operation_number, document_number, business_type, description, amount, document_type, currency, tax) {

    cy.log('Validate CXC Creation');

    cy.get('#btn_bo_subheader_add').click();
    cy.get('#ipt_bo_ModalAdd_CXC_CXP_clientTaxId').type(rut_ruc_client);
    cy.get('#ipt_bo_ModalAdd_CXC_CXP_debtorTaxId').type(rut_ruc_debtor);
    cy.get('#slc_bo_ModalAdd_CXC_CXP_accountType > .css-yk16xz-control').type(account_type + '{enter}');
    cy.get('#ipt_bo_ModalAdd_CXC_CXP_operationNumber').type(operation_number);
    cy.get('#ipt_bo_ModalAdd_CXC_CXP_documentNumber').type(document_number);
    cy.get('#slc_bo_ModalAdd_CXC_CXP_productType').type(business_type + '{enter}');
    cy.get('#ipt_bo_ModalAdd_CXC_CXP_description').type(description);
    cy.get('#ipt_bo_ModalAdd_CXC_CXP_amount').type(amount);
    cy.get('#slc_bo_ModalAdd_CXC_CXP_documentType').type(document_type + '{enter}');
    
    if(currency == 'USD' || currency == 'PEN') {
        cy.get('#slc_bo_ModalAdd_CXC_CXP_currency > .css-yk16xz-control > .css-1hwfws3').type(currency + '{enter}');
    }
    
    if (tax) { cy.get('#chk_bo_ModalAdd_CXC_CXP_taxSubject').click(); }; // Add tax
    
    cy.get('#kt_modal_addCxcCxp .btn-primary').click();
    cy.wait(4000);
    cy.get('.swal-title').should('contain', 'The Account Receivable was successfully created');
}

module.exports = { create_cxc };