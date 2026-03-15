const { create_cxc } = require('./page_create_cxc.js');
const { modal_cxc } = require('./page_modal_cxc.js');
const { filters_cxc } = require('./page_filters_cxc.js');

const environment = 'StagePeru'; // Select from: StagePeru, StageChile, DevPeru, DevChile
let data;

beforeEach(() => {
  cy.fixture(`ModuleCXC/${environment}_cxc.json`).then((jsonData) => { // Load test data based on environment
    data = jsonData;

    cy.login(data.user_email, data.user_password, data.base_url);

    const url_cxc_cxp = data.base_url + '/Backoffice/AccountsReceivablePayable/Inbox';
    cy.wait(8000);
    cy.visit(url_cxc_cxp);
    cy.wait(8000);
  });
});

describe("Complete CXC Flow", function () {

  it("CXC Modal", function () {
    modal_cxc(data.currency);
  });

  it("Create CXC", function () {
    const client_doc = data.rut_client || data.ruc_client;
    const debtor_doc = data.rut_debtor || data.ruc_debtor;
    
    create_cxc(client_doc, debtor_doc, data.account_type, data.operation_number, data.document_number, data.business_type, data.description, data.amount, data.document_type, data.currency, data.tax);
  });

  it("CXC Filters", function () {
    const client_doc = data.rut_client || data.ruc_client;
    const debtor_doc = data.rut_debtor || data.ruc_debtor;
    
    filters_cxc(
      date_from, date_to, client_doc, client_name, debtor_doc, debtor_name, 'ACTIVE'
    );
  });

});