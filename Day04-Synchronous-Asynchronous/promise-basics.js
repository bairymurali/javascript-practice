
const employeePromise = new Promise((resolve, reject) => {

    setTimeout(() => {

        const employee = {
            id: 101,
            name: "Murali Bairy",
            role: "Salesforce Developer"
        };

        if (employee.id === 101) {
            resolve(employee);
        } else {
            reject("Employee not found");
        }

    }, 2000);

});

employeePromise
    .then((employee) => {
        console.log("Employee Data after resolving the promise:", employee);
    })
    .catch((error) => {
        console.log("Error for rejection:", error);
    });
