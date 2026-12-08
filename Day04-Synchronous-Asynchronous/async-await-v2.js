function getEmployee() {

    return new Promise((resolve) => {

        setTimeout(() => {

            const employee = {
                id: 101,
                name: "Murali Bairy",
                role: "Salesforce Developer"
            };

            resolve(employee);

        }, 2000);

    });

}

async function displayEmployee() {

    console.log("Fetching employee details...");

    const employee = await getEmployee();

    console.log("Employee Data:", employee);

}

displayEmployee();