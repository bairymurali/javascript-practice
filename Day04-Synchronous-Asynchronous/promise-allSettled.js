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

const results = await Promise.allSettled([
    getEmployee(),
    getDepartment(101),
    getExperience(101)
]);

console.log(results);