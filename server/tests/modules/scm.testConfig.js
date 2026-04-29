const scmConfig = [
  {
    name: "Get All Suppliers",
    method: "get",
    url: "/api/scm/suppliers",
    input: {}
  },
  {
    name: "Register Supplier",
    method: "post",
    url: "/api/scm/suppliers",
    input: {
      name: "Global Tech Materials",
      contactPerson: "Mark Johnson",
      email: "mark@globaltech.com"
    }
  }
];

module.exports = scmConfig;
