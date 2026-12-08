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

async function displayResults() {
    const results = await Promise.allSettled([
        getEmployee(),
        getDepartment(102),
        getExperience(102)
    ]);

    results.forEach((result, index) => {
        console.log(`Promise ${index + 1}:`, result.status);

        if (result.status === "fulfilled") {
            console.log("Value:", result.value);
        } else {
            console.log("Error:", result.reason);
        }
    });
}

displayResults();