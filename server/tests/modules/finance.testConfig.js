const financeConfig = [
  {
    name: "Get All Transactions",
    method: "get",
    url: "/api/finance/transactions",
    input: {}
  },
  {
    name: "Record Expense",
    method: "post",
    url: "/api/finance/expenses",
    input: {
      amount: 450.00,
      category: "Office Supplies",
      date: "2026-04-20",
      description: "Printer ink and paper"
    }
  }
];

module.exports = financeConfig;
