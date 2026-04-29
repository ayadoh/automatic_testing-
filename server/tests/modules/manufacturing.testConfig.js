const manufacturingConfig = [
  {
    name: "Get Production Orders",
    method: "get",
    url: "/api/manufacturing/orders",
    input: {}
  },
  {
    name: "Start Production Order",
    method: "post",
    url: "/api/manufacturing/orders",
    input: {
      productId: "89a74bf21c",
      quantity: 100,
      startDate: "2026-04-20",
      status: "In Progress"
    }
  }
];

module.exports = manufacturingConfig;
