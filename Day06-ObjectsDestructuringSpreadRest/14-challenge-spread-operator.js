const contacts = [
    { Id: "C001", Name: "John Smith", Department: "IT", Salary: 60000 },
    { Id: "C002", Name: "David Peter", Department: "HR", Salary: 40000 },
    { Id: "C003", Name: "Murali Bairy", Department: "QA", Salary: 75000 }
];

const firstContact = {
    ...contacts[0]
};

console.log(firstContact.Salary);

firstContact.Salary = 65000;

console.log(firstContact.Salary);

const updatedContacts = contacts.map(contact => {
    if (contact.Id == "C002") {
        return {
            ...contact,
            Department: "Salesforce"
        };
    }

    return contact;
});

console.log("Original Contacts: ", contacts);
console.log("Updated Contacts: ", updatedContacts);