import pool from "../../config/db";

async function startEmployeeListener() {

    const client = await pool.connect();

    await client.query("LISTEN employee_channel");

    console.log("Listening to employee_channel...");

    client.on("notification", async (message) => {

        if (message.channel === "employee_channel" && message.payload) {

            const employee = JSON.parse(message.payload);

            console.log("New employee notification received:");
            console.log(employee);

            try {

                const response = await fetch("https://webhook.site/0af9a3ea-2423-41f6-b045-54c9a6683eef", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(employee)
                });

                console.log("Webhook status:", response.status);

            } catch (error) {
                console.error("Webhook error:", error);
            }

        }
    });
}
export default startEmployeeListener;