const crmConfig = [
  {
    name: "Get All Customers",
    method: "get",
    url: "/api/crm/customers",
    input: {}
  },
  {
    name: "Add Customer",
    method: "post",
    url: "/api/crm/customers",
    input: {
      name: "Acme Corp",
      email: "contact@acme.com",
      phone: "+1234567890",
      address: "123 Business Rd"
    }
  }
];

module.exports = crmConfig;
