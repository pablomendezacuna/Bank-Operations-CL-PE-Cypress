function filters_cxc (date_from, date_to, rut_ruc_client, client_name, rut_ruc_debtor, debtor_name, status) {

    cy.log('Filter validation');

    cy.wait(2000);
    cy.get('#btn_bo_subheader_filter').click();
    cy.get('#kt_modal_inbox_filter').should('be.visible');
    
    cy.get('#ipt_bo_filter_dateFrom').type(date_from);
    cy.get('#ipt_bo_filter_dateTo').type(date_to);
    cy.get('#ipt_bo_filter_clientTaxId').type(rut_ruc_client);
    cy.get('#ipt_bo_filter_clientName').type(client_name);
    cy.get('#ipt_bo_filter_debtorTaxId').type(rut_ruc_debtor);
    cy.get('#ipt_bo_filter_debtorName').type(debtor_name);
    cy.get('#slc_bo_filter_defaultStatus > .css-yk16xz-control > .css-1hwfws3').type(status + '{enter}');

    cy.get('#btn_bo_filter_search').click();
};

module.exports = { filters_cxc };