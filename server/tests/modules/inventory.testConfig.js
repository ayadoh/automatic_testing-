const inventoryConfig = [
  {
    name: "Get All Inventory Items",
    method: "get",
    url: "/api/inventory",
    input: {}
  },
  {
    name: "Add New Inventory Item",
    method: "post",
    url: "/api/inventory",
    input: {
      itemName: "Laptop",
      quantity: 50,
      price: 1200.00
    }
  }
];

module.exports = inventoryConfig;
