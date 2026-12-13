/***
 * Challenge: Employee Salary Analytics

Using the same employee array:
1. Filter employees earning more than ₹45,000.
2. Calculate their annual salaries.
3. Calculate the average annual salary of those employees.
4. Display the employee names and annual salaries.
5. Display the average annual salary.
 */

const employees = [
    { name: "Murali", salary: 50000 },
    { name: "David", salary: 60000 },
    { name: "John", salary: 45000 },
    { name: "Peter", salary: 70000 }
];

const highSalaryEmployees = employees.filter(employee => {
    return employee.salary > 50000;
});

const annualSalaries = employees.map(employee => {
    return employee.salary * 12;
});

const totalAnnualSalary = employees.reduce((total, employee) => {
    return total + employee.salary;
});

const averageAnnualSalary = totalAnnualSalary / employees.length;

console.log("High Salary Employees:", annualSalaries);

console.log("Total Annual Salary:", totalAnnualSalary);

console.log("Average annual salary: ", averageAnnualSalary);

console.log("Name: ", employees.name);
console.log("Salary: ", employees.salary);

