const express = require("express");
const cors = require("cors");
const path = require("path");
const initDB = require("./config/db");

const app = express();
app.use(express.json());
app.use(cors());

// serve frontend static
app.use(express.static(path.join(__dirname, "public")));

(async () => {
  try {
    const db = await initDB();

    const userModel = require("./models/userModel")(db);
    const userController = require("./controllers/userController")(userModel);
    const userRoutes = require("./routes/userRoutes")(userController);

    app.use("/api/users", userRoutes);

    // default: load frontend
    app.get("/", (req, res) => {
      res.sendFile(path.join(__dirname, "public", "index.html"));
    });

    const PORT = process.env.PORT || 8080;
    app.listen(PORT, () => {
      console.log(`✅ Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("❌ Error starting app:", err);
  }
})();
