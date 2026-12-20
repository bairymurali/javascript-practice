/*
TasK:

1. Create a function calculateTotalSalary(...salaries) that calculates total salary.
2. Pass all four employee salaries using the Rest parameter.
3. Use array destructuring to extract the first two employees and collect the remaining employees into remainingEmployees.
4. Use object destructuring to extract Id and Name from the first employee and collect the remaining properties into otherDetails.
5. Display all results.
*/

const employees = [
    { Id: "E001", Name: "John", Department: "IT", Salary: 60000 },
    { Id: "E002", Name: "David", Department: "HR", Salary: 40000 },
    { Id: "E003", Name: "Murali", Department: "QA", Salary: 75000 },
    { Id: "E004", Name: "Peter", Department: "IT", Salary: 55000 }
];

function calculateTotalSalary(...salaries) {
    let totalSalary = 0;

    for (const salary of salaries) {
        totalSalary += salary;
    }

    console.log("totalSalary: ", totalSalary);
}

const salaries = employees.map(employee => {
    const {
        Salary
    } = employee;

    return Salary;
});

console.log("Salaries: ", salaries);
calculateTotalSalary(...salaries);

// 3. Use array destructuring to extract the first two employees and 
// collect the remaining employees into remainingEmployees.
const [firstEmployee, secondEmployee, ...remainingEmployees] = employees;

console.log("First Employee:", firstEmployee);
console.log("Second Employee:", secondEmployee);
console.log("Remaining Employees:", remainingEmployees);

// 4. Use object destructuring to extract Id and Name from the first employee and 
// collect the remaining properties into otherDetails.
const {
    Id: employeeId,
    Name: employeeName,
    ...otherDetails
} = employees[0];

console.log("Employee ID:", employeeId);
console.log("Employee Name:", employeeName);
console.log("Other Details:", otherDetails);