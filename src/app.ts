import express from "express";
import employeeRoutes from "./routes/employee.routes";
import signupRoutes from "./routes/signup.routes";
import loginRoutes from "./routes/login.routes";
import taskRoutes from "./routes/task.routes";
import httpLogger from "./utils/httpLogger";
// import adminRoutes from "./routes/admin.routes";


const app = express();
app.use(httpLogger);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// app.use(adminRoutes);
app.use(taskRoutes);
app.use(loginRoutes)
app.use(employeeRoutes);
app.use(signupRoutes);


export default app;