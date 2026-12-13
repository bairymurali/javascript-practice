

const calculateAnnualSalaryArrow = (monthlySalary) => {
    return monthlySalary * 12;
};

let annualSalary = calculateAnnualSalaryArrow(5000);
console.log("Monthly Salary: " + 5000);
console.log("Annual Salary: " + annualSalary);