const express = require("express");

const app = express();

app.use(express.json());

const dbConnection = require("./app/config/db");
dbConnection();

const authRoute = require("./app/routes/authRoute");
const managerRoute = require("./app/routes/managerRoute");
const employeeRoute = require("./app/routes/employeeRoute");

app.use(authRoute);
app.use(managerRoute);
app.use(employeeRoute);

const port = 7005;
app.listen(port, () => {
  console.log(`http://localhost:${port}`);
});
