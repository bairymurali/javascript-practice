const employees = [
    { name: "Rahul", salary: 50000, department: "IT" },
    { name: "Priya", salary: 65000, department: "HR" },
    { name: "Amit", salary: 75000, department: "IT" },
    { name: "Sneha", salary: 45000, department: "Finance" },
    { name: "Kiran", salary: 90000, department: "IT" }
];

const allAbove40000 = employees.every(emp => emp.salary > 40000);

console.log("Are all employees earning more than ₹40,000? ", allAbove40000);

// Check whether all employees belong to the IT department.

const allInITDepartment = employees.every(emp => emp.department === "IT");

console.log("Are all employees in the IT department? ", allInITDepartment);

