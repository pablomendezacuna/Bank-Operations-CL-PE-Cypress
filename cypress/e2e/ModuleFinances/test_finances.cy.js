describe("Basic Finances", function () {
    let data;
    let finances_url;

    beforeEach(() => {
        cy.fixture('ModuleFinances/Chile_Finances.json').then((jsonData) => {
            data = jsonData;
            finances_url = data.base_url + '/Backoffice/Finances/Inbox';

            // login 
            cy.wait(8000);
            cy.visit(data.base_url);
            cy.wait(1000);
            cy.get('#username').type(data.user_email);
            cy.get('#password').type(data.user_password);
            cy.get('.login-form-body > .form-group > .btn').click();
            cy.wait(6000);
            
            Cypress.on('uncaught:exception', (err, runnable) => {
                return false;
            });
            
            // enter finances module
            cy.visit(finances_url);
            cy.wait(4000);
        });
    });

    it("Happy Path Validations", function () { 
        // current date creation
        const today = new Date();
        const year = today.getFullYear();
        const month = (today.getMonth() + 1).toString().padStart(2, '0');
        const day = today.getDate().toString().padStart(2, '0');
        const current_date = `${year}-${month}-${day}`; 

        // filter to get the desired doc
        cy.get('div.p-2 > .mx-1').type('entered');
        cy.get(':nth-child(4) > :nth-child(1) > .justify-content-between > .d-flex > .me-1').click();
        cy.get('.flex-column > .form-control').type(data.doc_id);
        cy.wait(3000);
        cy.get('.py-1 > .mr-2').click();
        cy.get(':nth-child(1) > :nth-child(1) > .d-flex > .px-1 > .cursor-pointer').click(); 

        // It is possible to deposit
        cy.log('It is possible to deposit');
        cy.get('#btn_bo_fin_Deposit').click();
        cy.get('#slc_bo_ModalFinances__targetBankType > .css-yk16xz-control > .css-1hwfws3').type('chile {enter}');
        cy.get('#itp_bo_ModalFinances_financeDate').type(current_date);
        cy.get('#btn_bo_fin_save').click();  
        cy.wait(3000);
        cy.get('.swal-text').should('contain', 'The operation was completed successfully');
        cy.get('.swal-button').click();
        cy.wait(3000);
        cy.get('div.p-2 > .mx-1').clear().type('deposited');
        cy.get('.my-2').should('contain', 'Deposited');    

        // It is possible to protest
        cy.get('.px-1 > .cursor-pointer').click();
        cy.log('It is possible to protest');
        cy.get('#btn_bo_fin_Protest').click();
        cy.get('#slc_bo_ModalFinances__protestReasonType > .css-yk16xz-control > .css-1hwfws3').type('expired {enter}');
        cy.get('#num_bo_ModalFinances_protestExpense').type('501');
        cy.get('#itp_bo_ModalFinances_financeDate').type(current_date);
        cy.get('#btn_bo_fin_save').click();  
        cy.wait(3000);
        cy.get('.swal-text').should('contain', 'The operation was completed successfully');
        cy.get('.swal-button').click();
        cy.get('div.p-2 > .mx-1').clear().type('protested');
        cy.get('.my-2').should('contain', 'Protested');    

        // It is possible to redeposit
        cy.log('It is possible to redeposit');
        cy.get('.px-1 > .cursor-pointer').click();
        cy.get('#btn_bo_fin_Redeposit').click();
        cy.get('#btn_bo_fin_save').click();  
        cy.get('.swal-text').should('be.visible').and('contain', 'The operation was completed successfully');
        cy.get('.swal-button').click();
        cy.get('div.p-2 > .mx-1').clear().type('redeposited');
        cy.get('.my-2').should('contain', 'Redeposited');  

        // It is possible to release
        cy.log('It is possible to release');
        cy.get('#kt_content > .kt-container--fluid').click();
        cy.get(':nth-child(1) > :nth-child(1) > .d-flex > .px-1 > .cursor-pointer').click();
        cy.get('#btn_bo_fin_Release').click();
        cy.get('#btn_bo_fin_save').click();  
        cy.get('.swal-text').should('be.visible').and('contain', 'The operation was completed successfully');
        cy.get('.swal-button').click(); 
    });
});