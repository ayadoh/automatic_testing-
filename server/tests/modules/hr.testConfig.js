const hrConfig = [
  {
    name: "Get All Employees",
    method: "get",
    url: "/api/hr/employees",
    input: {}
  },
  {
    name: "Add New Employee",
    method: "post",
    url: "/api/hr/employees",
    input: {
      firstName: "Jane",
      lastName: "Smith",
      department: "Engineering",
      position: "Developer",
      salary: 60000
    }
  }
];

module.exports = hrConfig;
