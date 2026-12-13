const calculateBonus = (salary) => {
    const bonus = salary * 0.10;
    return bonus;
}

let bonus = calculateBonus(5000);
console.log("Bonus: " + bonus);


const employees = [
    { name: "Murali", salary: 50000 },
    { name: "David", salary: 60000 },
    { name: "John", salary: 45000 },
    { name: "Peter", salary: 70000 }
];

const employeeAnnualSalaries = employees.map(employee => {

    return {
        name: employee.name,
        annualSalary: employee.salary * 12
    };

});

// Print the result

console.log(employeeAnnualSalaries);

/**
 * 
 * 
const employeeAnnualSalaries = employees.map(employee => ({
    name: employee.name,
    annualSalary: employee.salary * 12
}));

console.log(employeeAnnualSalaries);

 */