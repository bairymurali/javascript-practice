    function getEmployee() {
        return new Promise((resolve, reject) => {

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
    }

    async function displayEmployee() {

        try {

            console.log("Fetching employee details...");

            const employee = await getEmployee();

            console.log("Employee Data:", employee);

        } catch (error) {

            console.log("Error:", error);

        }
    }

    displayEmployee();