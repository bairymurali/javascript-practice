const contacts = [
    { Id: "sdfdsf123", Name: "John", Department: 'IT' },
    { Id: "sdfdsf124", Name: "Jacob", Department: 'Finance' }
];

const updatedContact = contacts.map(contact =>
    contact.Id === "sdfdsf123"
        ? { ...contact, Department: "HR" }
        : contact
);

console.log(updatedContact);