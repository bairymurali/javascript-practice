/***
 * 
 * Scenario
Imagine you're developing a Salesforce LWC component that displays Contact records.

The component receives Contact data from Salesforce. You need to:
1. Extract specific Contact details using destructuring.
2. Calculate total salaries using map() and Rest.
3. Update a Contact's Department using Spread.
4. Add a new Contact without modifying the original array.
5. Display the original and updated Contact records.
 */

const contacts = [
    {
        Id: "C001",
        Name: "John Smith",
        Department: "IT",
        Salary: 60000
    },
    {
        Id: "C002",
        Name: "David Peter",
        Department: "HR",
        Salary: 40000
    },
    {
        Id: "C003",
        Name: "Murali Bairy",
        Department: "QA",
        Salary: 75000
    },
    {
        Id: "C004",
        Name: "Peter John",
        Department: "IT",
        Salary: 55000
    }
];

const { Id, Name, Salary } = contacts[0];

const firstContactDetails = {
    Id,
    Name,
    Salary
};

console.log("firstContactDetails: ", firstContactDetails);

function calculateTotalSalary(...salaries) {
    let totalSalary = 0;

    for (const salary of salaries) {
        totalSalary += salary;
    }

    console.log("totalSalary: ", totalSalary);
}

const salaries = contacts.map(contact => {
    const {
        Salary
    } = contact;

    return Salary;
});

calculateTotalSalary(...salaries);

// Update David Peter's Department from HR to Salesforce.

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

const newContact = {
    Id: "C005",
    Name: "Steve Wilson",
    Department: "Development",
    Salary: 65000
};

// Create a new array using Spread Operator
const extendedContacts = [
    ...contacts,
    newContact
];

console.log("Original Contacts:", contacts);
console.log("Updated Contacts:", extendedContacts);

console.log("Original Contact Count:", contacts.length);
console.log("Updated Contact Count:", extendedContacts.length);

// 5. Validations

// Exercise 5 – Validation

console.log("\n========== CONTACT VALIDATION ==========");

// 1. Original Contact count
console.log("Original Contact Count:", contacts.length);

// 2. Updated Contact count
console.log("Updated Contact Count:", updatedContacts.length);

// 3. Original David Peter Department
const originalDavid = contacts.find(
    contact => contact.Id === "C002"
);

console.log("Original David Department:", originalDavid.Department);

// 4. Updated David Peter Department
const updatedDavid = updatedContacts.find(
    contact => contact.Id === "C002"
);

console.log("Updated David Department:", updatedDavid.Department);

// 5. Display Original Contacts
console.log("\n========== ORIGINAL CONTACTS ==========");

contacts.forEach(contact => {
    console.log(
        `${contact.Name} | ${contact.Department} | ${contact.Salary}`
    );
});

// 6. Display Updated Contacts
console.log("\n========== UPDATED CONTACTS ==========");

updatedContacts.forEach(contact => {
    console.log(
        `${contact.Name} | ${contact.Department} | ${contact.Salary}`
    );
});

// 7. Verify original array is unchanged
console.log("\n========== IMMUTABILITY CHECK ==========");

console.log(
    "Original array still has 4 Contacts:",
    contacts.length === 4
);

console.log(
    "Original David Department is still HR:",
    originalDavid.Department === "HR"
);

console.log(
    "Updated David Department is Salesforce:",
    updatedDavid.Department === "Salesforce"
);

console.log(
    "Updated array contains Steve Wilson:",
    updatedContacts.some(contact => contact.Id === "C005")
);