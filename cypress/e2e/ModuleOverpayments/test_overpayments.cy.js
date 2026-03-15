// test_overpayments.cy.js
describe("Basic Overpayments Flow", function () {
    let data;
    let ovp_number;

    before(() => {
        cy.fixture('ModuleOverpayments/Peru_Overpayments.json').then((jsonData) => {
            data = jsonData;
        });
    });

    it("Create Overpayment", function () {
        const ovp_url = `${data.base_url}/Backoffice/Excedente/Bandeja`;

        cy.log('Log In');
        cy.wait(4000);
        cy.visit(data.base_url);
        cy.wait(4000);
        cy.get('#username').should('be.visible').type(data.user_email);
        cy.get('#password').should('be.visible').type(data.user_password);
        cy.get('.login-form-body > .form-group > .btn').click();
        cy.wait(8000);
        cy.visit(ovp_url);

        cy.get('#btn_bo_subheader_add').should('be.visible').click();

        cy.log('Step 1'); // Validate labels and filters in Step 1
        cy.log('Validate Labels');
        cy.wait(2000);
        const labels = ['Executive', 'Assignor RUC', 'Assignor Company Name', 'Overpayment', 'Current Portfolio', 'Delinquent Portfolio', 'Protest', 'AR', 'Not Assigned', 'Leasing Debt', 'AP'];
        labels.forEach(label => cy.get('.col-12').should('contain', label));
        cy.get('.flex-row-reverse > .btn').click();
        cy.get('.css-1bt9p2g-control > .css-1hwfws3').type(data.currency + '{enter}');
        cy.get('#taxIdFilter').type(data.client_rut);
        cy.get('#filterOverpayment').click();
        cy.wait(2000);
        cy.get('[data-ktwizard-state="current"] > .kt-form__section > .kt-wizard-v1__form > #dvOverpayment > .kt-heading > .text-primary').should('contain', data.currency);
        cy.get('.flaticon2-delete').click();
        cy.get('.kt-radio > span').click();
        cy.get('[data-ktwizard-state="current"] > .kt-form__actions > .btn').click();

        cy.log('Step 2'); // Apply documents, cxc and overpayment in Step 2
        cy.wait(2000);
        cy.get('#overpaymentApplicationAmount0').click();
        cy.get('#kt_modal_table14 > .modal-dialog > .modal-content > .modal-body > .col-lg-12 > .sc-idiyUo > .col-sm-12 > #kt_table_factoring_filter > .d-flex > #search').type(data.ovp1);
        cy.wait(2000);
        cy.get('#kt_modal_table14 > .modal-dialog > .modal-content > .modal-body > .col-lg-12 > .sc-hHLeRK > .sc-kgflAQ > .sc-bczRLJ > .sc-gsnTZi > .sc-dkzDqf > .sc-evZas > .kt-checkbox > span').click();
        cy.get('#kt_modal_table14 > .modal-dialog > .modal-content > .modal-footer > .btn-primary').click();

        // if applying cxc 
        if (data.cxc1) {
            cy.wait(2000);
            cy.get('[id^="arApplicationAmount0"][style="color: rgb(39, 57, 193); cursor: pointer;"]')
                .should('have.length.greaterThan', 0)
                .eq(0)   
                .click();
            cy.get('#kt_modal_table3 > .modal-dialog > .modal-content > .modal-body > .col-lg-12 > .sc-idiyUo > .col-sm-12 > #kt_table_factoring_filter > .d-flex > #search').type(data.cxc1);
            cy.wait(2000);
            cy.get('#kt_modal_table3 > .modal-dialog > .modal-content > .modal-body > .col-lg-12 > .sc-hHLeRK > .sc-kgflAQ > .sc-bczRLJ > .sc-gsnTZi > .sc-dkzDqf > .sc-evZas > .kt-checkbox > span').click();
            
            // if applying partial amount
            if (data.amount_cxc1) {
                cy.get('[id^="applyAmountAR"]').clear().type(data.amount_cxc1);
                cy.wait(2000);
            }
            cy.get('#kt_modal_table3 > .modal-dialog > .modal-content > .modal-footer > .btn-primary').click();
        }
        
        // if applying doc
        if (data.doc1) {
            cy.wait(2000);
            cy.get('#docApplicationAmount0').click();
            cy.get('#kt_modal_table5 > .modal-dialog > .modal-content > .modal-body > .col-lg-12 > .sc-idiyUo > .col-sm-12 > #kt_table_factoring_filter > .d-flex > #search').type(data.doc1);
            cy.wait(2000);
            cy.get('#kt_modal_table5 > .modal-dialog > .modal-content > .modal-body > .col-lg-12 > .sc-hHLeRK > .sc-kgflAQ > .sc-bczRLJ > .sc-gsnTZi > .sc-dkzDqf > .sc-evZas > .kt-checkbox > span').click();

            // if applying partial amount
            if (data.amount_doc1) {
                cy.get('[id^="applyAmountDOC"]').clear().type(data.amount_doc1);
                cy.wait(2000);
            }
            cy.get('#kt_modal_table5 > .modal-dialog > .modal-content > .modal-footer > .btn-primary').click();
        }
        
        cy.get('[data-ktwizard-state="current"] > .kt-form__actions > .btn-brand').click();

        cy.log('Step 3'); // Add payment method in Step 3
        cy.get('#paymentMethod0 > .la').click();
        cy.wait(2000);
        cy.get('#tabPayment > .form-group > .col-lg-6 > #dvComboPaymentMethodType > .css-yk16xz-control > .css-1hwfws3').type(data.payment_method + '{enter}');
        cy.wait(2000);
        cy.get('#dvComboBelongsTo > .css-yk16xz-control > .css-1hwfws3').type('holder{enter}');
        cy.get('#dvComboAccount > .css-yk16xz-control > .css-1hwfws3').type(data.currency + '{enter}');
        cy.get('#modalAddPaymentMethod > .modal-dialog > .modal-content > .modal-footer > .btn').click();
        cy.get('[data-ktwizard-state="current"] > .kt-form__actions > .btn-brand').click();
        
        cy.log('Step 4'); // Comment and send to approval in Step 4
        cy.get('#comment0 > .la').click();
        cy.get('#commentStep4Overpayment').type('Auto testing');
        cy.get('#kt_modal_comment > .modal-dialog > .modal-content > .modal-footer > .btn-primary').click();
        cy.wait(4000);
        cy.get('button').contains('Accept').click();
        cy.get(':nth-child(2) > .swal-button').click(); 
        cy.get('.swal-title').should('contain', 'The operation was successfully sent to the inbox');

        cy.get('.swal-text').invoke('text').then((text) => {   // Extract generated Overpayment number from the success message
            ovp_number = text.match(/\d+/)[0];
            cy.log('The generated Overpayment is ' + ovp_number);
        });
    });

    function approve() { // Function to approve Overpayment in Treasury inbox
        const ovp_url = `${data.base_url}/Backoffice/Excedente/Bandeja`;

        cy.wait(8000);
        cy.visit(ovp_url);

        cy.get('#search').type(ovp_number);
        cy.get('.sc-evZas > .kt-checkbox > span').click();
        cy.get('.row > :nth-child(1) > .btn').click();
        cy.wait(2000);
        cy.get('#swal2-input').type('ok Auto');
        cy.get('.swal2-confirm').click();
        cy.wait(2000);
        cy.get('.swal-text').should('contain', 'The overpayments were successfully approved');
        cy.get('.swal-button').click();
    }

    it("Approve Overpayment", function () { // Approve Overpayment in Treasury inbox
        cy.log('Approval 1');
        cy.wait(4000);
        cy.visit(data.base_url);
        cy.wait(4000);
        cy.get('#username').type(data.approver1_email);
        cy.get('#password').type(data.approver1_password);
        cy.get('.login-form-body > .form-group > .btn').click();
        approve();

        cy.wait(2000);
        cy.get('#span_bo_exc_state2').should('contain', 'Treasury');
    });

    it('Overpayment Draft', function () { // Draft Overpayment in Bank Interfaces if execute_draft flag is 1 in the json, if not, skip this test
        if (data.execute_draft === 1) {
            cy.log('Overpayment Draft: ' + ovp_number);
    
            const bank_interfaces_url = `${data.base_url}/Operaciones/Interfaces/Bancarias`;
    
            cy.log('Log In');
            cy.wait(4000);
            cy.visit(data.base_url);
            cy.wait(4000);
            cy.get('#username').should('be.visible').type(data.approver2_email);
            cy.get('#password').should('be.visible').type(data.approver2_password);
            cy.get('.login-form-body > .form-group > .btn').click();
            cy.wait(8000);
            cy.visit(bank_interfaces_url);
    
            // search cxp in operations to generate and generate
            cy.giro_generate(ovp_number, data.currency, 'Overpayment');

            // search cxp in generated interfaces and draft it
            cy.giro_interfaces(ovp_number, 'Overpayment');
        } else {
            cy.log('Test without sending Overpayment to draft');
            Cypress._.noop(); 
        }
    });
});