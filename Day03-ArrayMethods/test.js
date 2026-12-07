const employees = [
    { id: 101, name: 'Rahul', department: 'IT', salary: 50000 },
    { id: 102, name: 'Priya', department: 'HR', salary: 60000 },
    { id: 103, name: 'Amit', department: 'Finance', salary: 70000 },
    { id: 104, name: 'Sneha', department: 'IT', salary: 80000 },
    { id: 105, name: 'Arjun', department: 'Sales', salary: 65000 }
];

const employeeSalaryAbove75k = employees.find((employee) => employee.salary > 75000);

console.log('emp salary above 75k:  ', employeeSalaryAbove75k);

// console.log(`emp salary above 75k:  ${employeeSalaryAbove75k}`);