import app from "./src/app";
import initializeSocket  from "./src/socket/socket";
import setup from "./src/database/setup";
import taskSetup from "./src/database/taskSetup";
import registerSetup from "./src/database/register.setup";
import notificationSetup from "./src/database/notificationSetup";
import chatSetup from "./src/database/chatSetup";
import notiModel from "./src/models/notification.model";
import cron from "node-cron";
import dotenv from "dotenv";
import { createServer } from "http";


dotenv.config();
await registerSetup();
await setup();
await taskSetup()
await notificationSetup()
await chatSetup()

// just testing it
cron.schedule("*/10 * * * * *", async function () {
     await notiModel()
    console.log("running a task every 10 second");
});

const server = createServer(app);
initializeSocket(server)

server.listen(3000, () => {
    console.log("Server started at http://localhost:3000");
});