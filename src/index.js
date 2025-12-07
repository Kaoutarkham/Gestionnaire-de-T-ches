const app = require("./src/app");
const sequelize = require("./src/server");

const PORT = process.env.PORT || 3000;

sequelize
  .authenticate()
  .then(() => console.log("Database connected ✅"))
  .catch((err) => console.log("DB Error:", err));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
