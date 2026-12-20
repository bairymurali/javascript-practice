// const contact = {
//     Id: "C002",
//     FirstName: "David",
//     LastName: "Peter",
//     Salary: 40000
// };

// const {
//     department = "test department"
// } = contact;

// console.log(department);


const contact = {
    Department: null
};

const {
    Department = "Not Assigned"
} = contact;

console.log(Department);

