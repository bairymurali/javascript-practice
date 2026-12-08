
function getEmployee() {

    return new Promise((resolve) => {

        setTimeout(() => {

            const employee = {
                id: 101,
                name: "Murali Bairy",
                role: "Salesforce Developer",
                department: "Salesforce Development",
                experience: "16 years"
            };

            resolve(employee);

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

getEmployee()
    .then((employee) => {

        console.log("Employee Name:", employee.name);

        return getDepartment(employee.id);

    })
    // .then((department) => {

    //     console.log("Department:", department);
    //     return getExperience(101);

    // })
    // .then((experience) => {
    //     console.log("Experience:", experience);
    // })
    .catch((error) => {

        console.log("Error:", error);

    });
