const purchasingConfig = [
  {
    name: "Get All Purchase Orders",
    method: "get",
    url: "/api/purchasing/orders",
    input: {}
  },
  {
    name: "Create Purchase Order",
    method: "post",
    url: "/api/purchasing/orders",
    input: {
      supplierId: "64234bcede7", 
      totalAmount: 5000,
      status: "Pending"
    }
  }
];

module.exports = purchasingConfig;
