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

contacts.forEach(contact => {

    // Object destructuring with property renaming and defaults
    const {
        FirstName: fname,
        LastName: lname,
        Department: dept = "Not Assigned",
        Salary: sal = 0
    } = contact;

    const fullName = `${fname} ${lname}`;

    console.log('Contact: ', fullName);
    console.log('Department: ', dept);
    console.log('Salary: ', sal);
    console.log("-------------------------");
});

