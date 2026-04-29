const salesConfig = [
  {
    name: "Get All Sales Items",
    method: "get",
    url: "/api/sales",
    input: {}
  },
  {
    name: "Create Sales Order",
    method: "post",
    url: "/api/sales",
    input: {
      customerName: "John Doe",
      amount: 150.50,
      status: "Pending"
    }
  }
];

module.exports = salesConfig;
