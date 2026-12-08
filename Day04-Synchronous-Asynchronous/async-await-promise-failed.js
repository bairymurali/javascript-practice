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

    try {

        const employee = await getEmployee();

        console.log("Employee Data:", employee);

    } catch (error) {

        console.log("Error:", error);

    }

}

displayEmployee();