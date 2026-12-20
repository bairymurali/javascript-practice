const contact = {
    Id: "003ABC123",
    FirstName: "John",
    LastName: "Smith",
};

const updatedContact = {
    ...contact,
    LastName: "Doe",
    Email: "john@example.com",
    Department: "IT"
};

console.log("updated contact: ", updatedContact);