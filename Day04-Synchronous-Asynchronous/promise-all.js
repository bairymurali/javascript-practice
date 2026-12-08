
function getEmployee() {

    return new Promise((resolve) => {

        setTimeout(() => {

            resolve({
                id: 101,
                name: "Murali Bairy",
                role: "Salesforce Developer"
            });

        }, 2000);

    });
}

function getDepartment(employeeId) {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            if (employeeId === 101) {
                resolve("Salesforce Development");
            } else {
                reject("Department not found");
            }

        }, 2000);

    });
}

function getExperience(employeeId) {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            if (employeeId === 101) {
                resolve("16 years");
            } else {
                reject("Experience not found");
            }

        }, 2000);

    });

}

// Execute all three Promises concurrently
Promise.all([
    getEmployee(),
    getExperience(102),
    getDepartment(102)

])
    .then(([employee, department, experience]) => {

        console.log("Employee:", employee.name);
        console.log("Department:", department);
        console.log("Experience:", experience);

    })
    .catch((error) => {

        console.log("Error:", error);

    });