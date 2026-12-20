const contacts = [
    { Id: "C001", Name: "John Smith", Department: "IT" },
    { Id: "C002", Name: "Sachi T", Department: "HR" },
    { Id: "C003", Name: "Sehwag V", Department: "Finance" }
];

const updatedContacts = contacts.map(contact => {
    if (contact.Id === "C002") {
        return {
            ...contact,
            Department: "Salesforce"
        };
    }

    return contact;
});

console.log("Original Contacts: ", contacts);
console.log("Updated Contacts: ", updatedContacts);