const contact = {
    Id: "123A4",
    FirstName: "Murali",
    LastName: "Bairy",
    Department: null,
    Salary: 75000
};

const copyContact = { ...contact };

console.log(contact);

console.log("====================")

console.log(copyContact);

const updatedContact = {
    ...contact,
    Department: "Salesforce"
};

console.log("Updated Contact: ", updatedContact.Department);
console.log("Updated Contact: ", updatedContact);