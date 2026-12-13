
const employees = [
    { name: "Murali", salary: 50000 },
    { name: "David", salary: 60000 },
    { name: "John", salary: 45000 },
    { name: "Peter", salary: 70000 }
];

// Calculate total monthly salary using reduce()

const totalMonthlySalary = employees.reduce(
    (total, employee) => {
        return total + employee.salary;
    },
    0
);

// Print the result

console.log("Total Monthly Salary:", totalMonthlySalary);


/*** 
 * Senior level tip:
 * 
 * 
 * 
const totalMonthlySalary = employees.reduce(
    (total, employee) => total + employee.salary,
    0
);

console.log("Total Monthly Salary:", totalMonthlySalary);

 */