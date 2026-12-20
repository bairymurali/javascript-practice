const contact = {
    Id: "123A4",
    FirstName: "Murali",
    LastName: "Bairy",
    Department: null,
    Salary: 75000
};

const {
    Id: id,
    FirstName: fname,
    LastName: lname,
    Department: dept = "Not Assigned",
    Salary: sal = 85000
} = contact

console.log(id);
console.log(fname);
console.log(lname);
console.log(dept);
console.log(sal);