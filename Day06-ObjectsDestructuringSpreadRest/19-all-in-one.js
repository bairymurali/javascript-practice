const employee = {
    Id: 101,
    Name: "Murali",
    Department: "QA",
    Salary: 75000,
    test: null
};

//using . notation --> Wihtout destructuring
console.log(employee.Id);
console.log(employee.Name);
console.log(employee.Department);
console.log(employee.Salary);

console.log(employee["Id"]);
console.log(employee["Name"]);
console.log(employee["Department"]);
console.log(employee["Salary"]);

// with destructuring
const {
    Id,
    Name,
    Department,
    Salary,
    test
} = employee;

console.log("===========with destructuring=============")
console.log(Name);
console.log(test);
console.log(Department);
console.log(Salary);
console.log(Id);

// Renaming properties
const {
    Id: id,
    Name: empName,
    Department: dept,
    Salary: sal,
} = employee;

console.log("================Renaming properties============")
console.log(id);
console.log(empName);
console.log(dept);
console.log(sal);

// Spread operator
const updatedEmployee = {
    ...employee,
    Locator: "Hyderabad",
    Skill: "LWC"
};

console.log("============Spread operator=============");
console.log("employee: ", employee);
console.log("updatedEmployee: ", updatedEmployee);

// lwc style spread operator
const contacts = [
    { Id: "ABC123", Name: "Kevin Peterson", Department: "IT", Salary: 65000 },
    { Id: "DEF456", Name: "Darren Gough", Department: "HR", Salary: 75000 }
];

console.log("=============lwc style spread operator================");
console.log("lwc style spread operator: ", contacts)

const updatedContacts = contacts.map(contact =>
    contact.Id === "ABC123" ? { ...contact, Department: "Salesforce" } : contact
);

console.log("lwc style spread operator: ", updatedContacts);

// Rest operator 
function calculateTotal(...numbers) {
    let total = 0;

    for (const number of numbers) {
        total += number;
    }

    return total;
}

console.log("Sum of number from 1 to 10: ", calculateTotal(1, 2, 3, 4, 5, 6, 7, 8, 9, 10));

// object destructuring - multiple contacts in the array
const multipleContactsDestructuring = [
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

const firstContact = multipleContactsDestructuring[0];

const {
    Id: IdOne,
    FirstName,
    LastName,
    Department: DepartmentOne,
    Salary: SalaryOne
} = firstContact;

const fullName = `${FirstName} ${LastName}`;

console.log("======================object destructuring - multiple contacts in the array===============");
console.log("Contact: ", fullName);
console.log("IdOne: ", IdOne);
console.log("DepartmentOne: ", DepartmentOne);
console.log("SalaryOne: ", SalaryOne);

// Assigning default value in destructuring
const contactSalesforce = {
    DepartmentSalesforce: null
};

const {
    DepartmentSalesforce = "Science"
} = contactSalesforce;

console.log("DepartmentSalesforce Assigned: ", DepartmentSalesforce);

// Renaming and Default Values Destructuring
const agastyaContacts = {
    Id: "A001",
    Name: "Agastya",
    Grade: "UKG",
    School: "HPS",
    Location: "Uppal",
    Age: 5
};

const {
    Id: idTwo,
    Name: nameTwo,
    Grade: grade,
    School: school,
    Location: location,
    Age: age,
    Gender: gender = "Male"
} = agastyaContacts;

console.log("agastyaContacts: ", agastyaContacts);
console.log("IdTwo: ", idTwo);
console.log("nameTwo: ", nameTwo);
console.log("grade: ", grade);
console.log("School: ", school);
console.log("Location: ", location);
console.log("Gender: ", gender);
console.log("Age: ", age);

// 11-destructuring-rename-default-challenge 
const muraliContacts = [

    {
        Id: "C001",
        FirstName: "John",
        LastName: "Smith",
        Department: "IT",
        Salary: 60000
    },
    {
        Id: "C002",
        FirstName: "Steve",
        LastName: "Smith",
        Salary: 70000
    },
    {
        Id: "C001",
        FirstName: "Morne",
        LastName: "Morkel",
        Department: "Food",
        Salary: 40000
    }
];

muraliContacts.forEach(contact => {
    const {
        Id: idMurali,
        FirstName: fname,
        LastName: lname,
        Department: dept = "Not Assigned",
        Salary: sal
    } = contact;

    const fullNameMBairy = `${fname} ${lname}`;

    console.log("============11-destructuring-rename-default-challenge=================")
    console.log("Contact: ", fullNameMBairy);
    console.log("Ranmed ID: ", idMurali);
    console.log("Ranmed FirstName: ", fname);
    console.log("Renamed lastName: ", lname);
    console.log("Changed Department: ", dept);
    console.log("Salary: ", sal);
});

// 12-copy-object-using-spread-operator
const kalluContact = {
    Id: "A1234",
    Name: "Kallu",
    Skill: "Salesforce",
    YearsOfExp: 4,
    ReadyForRelocation: false
}

const anirudhContact = { ...kalluContact };
console.log("============12-copy-object-using-spread-operator=============")
console.log("kalluContact: ", kalluContact);
console.log("anirudhContact: ", anirudhContact);

const aniruduContactUpdated = {
    ...anirudhContact,
    Skill: "lwc"
}

console.log("anirudhContactUpdated: ", aniruduContactUpdated);
console.log("============12-copy-object-using-spread-operator=============")

// 13-practical-lwc-style-spread-operator
const groupizeContacts = [
    {
        Id: "AOne234",
        Name: "Josh Schramm",
        Department: "ROR",
        Location: "Boston",
        Hobby: "Reading Books"
    },
    {
        Id: "ATwo234",
        Name: "Mike Burkle",
        Department: "ROR",
        Location: "Califronia",
        Hobby: "skiing"
    },
    {
        Id: "AThree234",
        Name: "Megan Darwin",
        Department: "ROR",
        Location: "Beverly",
        Hobby: "Reading Books"
    }
];

const updatedGroupizeContacts = groupizeContacts.map(contact => {
    if (contact.Id === "ATwo234") {
        return {
            ...contact,
            Department: "Typescript"
        };
    }
    return contact;
});

console.log("==============practical-lwc-style-spread-operator================");
console.log("groupizeContacts: ", groupizeContacts);
console.log("updatedGroupizeContacts: ", updatedGroupizeContacts);
console.log("==============practical-lwc-style-spread-operator================");

// 14-challenge-spread-operator
const marsContacts = [
    { Id: "C001", Name: "John Smith", Department: "IT", Salary: 60000 },
    { Id: "C002", Name: "David Peter", Department: "HR", Salary: 40000 },
    { Id: "C003", Name: "Murali Bairy", Department: "QA", Salary: 75000 }
];

const marsFirstContact = {
    ...marsContacts[0]
};

console.log(marsFirstContact.Salary);

firstContact.Salary = 65000;

console.log(firstContact.Salary);

const marsUpdatedContacts = marsContacts.map(contact => {
    if (contact.Id == "C002") {
        return {
            ...contact,
            Department: "Salesforce"
        };
    }

    return contact;
});

console.log("Original Contacts: ", marsContacts);
console.log("Updated Contacts: ", marsUpdatedContacts);

// 15-rest-array-destructuring
const courses = ["Salesforce", "Oracle", "SAP", "Testing", "Automation"];
console.log("==============rest-array-destructuring===============");
console.log("courses: " + courses);

const [firstDepartment, secondDepartment, ...remainingDepartments] = courses;

console.log("First Department: ", firstDepartment);
console.log("Second Department: ", secondDepartment);
console.log("Remaining Department: ", remainingDepartments);
console.log("==============rest-array-destructuring===============");

//16-rest-operator-in-object-destructuring
const carDetails = {
    carId: "C001",
    carName: "Baleno",
    Automatic: false,
    Diesel: true,
    Seater: 7
};

const { carId, carName, ...otherDetails } = carDetails;

console.log("==============rest-operator-in-object-destructuring===============");
console.log("carId: ", carId);
console.log("carName: ", carName);
console.log("Other details: ", otherDetails);
console.log("==============rest-operator-in-object-destructuring===============");

// 17-rest-operator-objDestructuring-challenge
/*
TasK:

1. Create a function calculateTotalSalary(...salaries) that calculates total salary.
2. Pass all four employee salaries using the Rest parameter.
3. Use array destructuring to extract the first two employees and collect the remaining employees into remainingEmployees.
4. Use object destructuring to extract Id and Name from the first employee and collect the remaining properties into otherDetails.
5. Display all results.
*/

const employees = [
    { Id: "E001", Name: "John", Department: "IT", Salary: 60000 },
    { Id: "E002", Name: "David", Department: "HR", Salary: 40000 },
    { Id: "E003", Name: "Murali", Department: "QA", Salary: 75000 },
    { Id: "E004", Name: "Peter", Department: "IT", Salary: 55000 }
];

function calculateTotalSalary(...salaries) {
    let totalSalary = 0;

    for (const salary of salaries) {
        totalSalary += salary;
    }

    console.log("totalSalary: ", totalSalary);
}

const salaries = employees.map(employee => {
    const {
        Salary
    } = employee;

    return Salary;
});

console.log("Salaries: ", salaries);
calculateTotalSalary(...salaries);

// 3. Use array destructuring to extract the first two employees and 
// collect the remaining employees into remainingEmployees.
const [firstEmployee, secondEmployee, ...remainingEmployees] = employees;

console.log("First Employee:", firstEmployee);
console.log("Second Employee:", secondEmployee);
console.log("Remaining Employees:", remainingEmployees);

// 4. Use object destructuring to extract Id and Name from the first employee and 
// collect the remaining properties into otherDetails.
const {
    Id: employeeId,
    Name: employeeName,
    ...remainingEmployeeDetails
} = employees[0];

console.log("Employee ID:", employeeId);
console.log("Employee Name:", employeeName);
console.log("Other Details:", remainingEmployeeDetails);
