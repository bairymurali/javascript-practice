
const employees = [
    { name: "Murali", salary: 50000 },
    { name: "David", salary: 60000 },
    { name: "John", salary: 45000 },
    { name: "Peter", salary: 70000 }
];

// Step 1: Filter employees
const highSalaryEmployees = employees.filter(
    employee => employee.salary > 50000
);

// Step 2: Calculate annual salaries
const annualSalaries = highSalaryEmployees.map(
    employee => ({
        name: employee.name,
        annualSalary: employee.salary * 12
    })
);

// Step 3: Calculate total annual salary
const totalAnnualSalary = annualSalaries.reduce(
    (total, employee) => total + employee.annualSalary,
    0
);

console.log("High Salary Employees:", annualSalaries);

console.log("Total Annual Salary:", totalAnnualSalary);
