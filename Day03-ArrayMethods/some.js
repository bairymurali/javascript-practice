const employees = [
    { name: "Rahul", salary: 50000, department: "IT" },
    { name: "Priya", salary: 65000, department: "HR" },
    { name: "Amit", salary: 75000, department: "IT" },
    { name: "Sneha", salary: 45000, department: "Finance" },
    { name: "Kiran", salary: 90000, department: "IT" }
];

const hasHighSalaryEmployee = employees.some((employee) => {
    return employee.salary > 80000;
})

const hasITDepartmentEmployee = employees.some(emp => emp.department === "IT");

console.log("Is there any employee in the IT department? ", hasITDepartmentEmployee);

console.log("Is there any employee earning more than ₹80,000? ", hasHighSalaryEmployee);

// Check whether any employee earns more than ₹85,000.

const hasVeryHighSalaryEmployee = employees.some(emp => emp.salary > 85000);

console.log("Is there any employee earning more than ₹85,000? ", hasVeryHighSalaryEmployee);

// Check whether any employee belongs to the Sales department.

const hasSalesDepartmentEmployee = employees.some(emp => emp.department === "Sales");

console.log("Is there any employee in the Sales department? ", hasSalesDepartmentEmployee); 

