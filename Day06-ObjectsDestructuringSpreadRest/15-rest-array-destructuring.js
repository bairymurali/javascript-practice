const departments = ["IT", "HR", "QA", "Finance", "Sales"];

const [firstDepartment, secondDepartment, ...remainingDepartments] = departments;

console.log("First Department: ", firstDepartment);
console.log("Second Department: ", secondDepartment);
console.log("Remaining Department: ", remainingDepartments);

