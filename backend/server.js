require("dotenv").config();
let app = require("./src/app");
const connectDB = require("./src/config/db");

connectDB();

const port = process.env.PORT;

app.listen(port, () => {
  console.log(`app is running on port ${port}`);
});
