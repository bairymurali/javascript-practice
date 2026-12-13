
/***
 * LWC Contact Analytics
 */

// Original Contact records
const contacts = [
    { Id: "C001", Name: "John", Department: "IT", Salary: 60000 },
    { Id: "C002", Name: "David", Department: "HR", Salary: 40000 },
    { Id: "C003", Name: "Peter", Department: "IT", Salary: 75000 },
    { Id: "C004", Name: "Steve", Department: "Finance", Salary: 55000 },
    { Id: "C005", Name: "Robert", Department: "HR", Salary: 35000 }
];

// STEP 1: Filter contacts earning more than 50000

const salaryAbove50k = contacts.filter(
    contact => contact.Salary > 50000
);

// STEP 2: Extract Name, Department and Salary using map()

const nameAndDept = salaryAbove50k.map(contact => ({
    Name: contact.Name,
    Department: contact.Department,
    Salary: contact.Salary
}));

// STEP 3: Calculate total salary using reduce()

const totalSalary = salaryAbove50k.reduce(
    (total, contact) => total + contact.Salary,
    0
);

// STEP 4: Calculate average salary

const averageSalary = salaryAbove50k.length > 0
    ? totalSalary / salaryAbove50k.length
    : 0;

// STEP 5: Display filtered employee details

console.log("===== CONTACT SALARY DETAILS =====");

nameAndDept.forEach(contact => {
    console.log(
        "Name:", contact.Name,
        "| Department:", contact.Department,
        "| Salary:", contact.Salary
    );
});

// STEP 6: Display salary summary

console.log("===== SALARY SUMMARY =====");

console.log("Total Contacts:", nameAndDept.length);

console.log("Total Salary:", totalSalary);

console.log("Average Salary:", averageSalary);
