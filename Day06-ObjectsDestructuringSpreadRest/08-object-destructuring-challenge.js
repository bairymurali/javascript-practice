const contacts = [
    {
        Id: "C001",
        FirstName: "John",
        LastName: "Smith",
        Department: "IT",
        Salary: 60000
    },
    {
        Id: "C002",
        FirstName: "David",
        LastName: "Peter",
        Department: "HR",
        Salary: 40000
    },
    {
        Id: "C003",
        FirstName: "Murali",
        LastName: "Bairy",
        Department: "QA",
        Salary: 75000
    }
];

const firstContact = contacts[0];

const {
    Id,
    FirstName,
    LastName,
    Department,
    Salary
} = firstContact;

const fullName = `${FirstName} ${LastName}`;

console.log("First Name: " + FirstName);
console.log("Last Name: " + LastName);
console.log("Full Name: " + fullName);
console.log("Salary: " + Salary);


