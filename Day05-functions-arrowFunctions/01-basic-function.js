function calculateSalary(basicSalary, bonus) {
    let totalSalary = basicSalary + bonus;
    return totalSalary;
}

let employeeSalary = calculateSalary(50000, 10000);

console.log(employeeSalary);