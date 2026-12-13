
const employees = [
    { name: "Murali", salary: 50000 },
    { name: "David", salary: 60000 },
    { name: "John", salary: 45000 },
    { name: "Peter", salary: 70000 }
];

// Filter employees earning more than 50000

const highSalaryEmployees = employees.filter(employee => {
    return employee.salary > 50000;
});

// Print filtered employees

console.log(highSalaryEmployees);

/**
 * 
 * 
const highSalaryEmployees = employees.filter(
    employee => employee.salary > 50000
);

console.log(highSalaryEmployees);

 */