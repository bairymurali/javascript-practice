const contact = {
    Id: "C001",
    Name: "John Smith",
    Department: "IT",
    Salary: 60000,
    Email: "john@example.com"
};

const { Id, Name, ...otherDetails } = contact;

console.log("Id: ", Id);
console.log("Name: ", Name);
console.log("Other details: ", otherDetails);

//SyntaxError: Rest element must be last element
// const { Id,  ...otherDetails, Name } = contact;
