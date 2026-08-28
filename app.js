import express from "express";
import session from "express-session";
import authRoutes from "./Routes/auth.js";
import menuRoutes from "./Routes/menu.js";
import cartRoutes from "./Routes/cart.js";
import orderRoutes from "./Routes/order.js";
import adminRoutes from "./Routes/admin.js";
import aboutRoutes from "./Routes/about.js";
import contactRoutes from "./Routes/contact.js";


const app = express();
const PORT = 3000;

// EJS
app.set("view engine", "ejs");
app.set("views", "./Views");

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


// Static files
app.use(express.static("Public"));

// Session
app.use(
  session({
    secret: "restaurant-secret-key",
    resave: false,
    saveUninitialized: false
  })
);

app.use(express.json());

app.use("/", authRoutes); 
app.use("/", menuRoutes);
app.use("/", cartRoutes);
app.use("/", orderRoutes);
app.use("/", adminRoutes);
app.use("/", aboutRoutes);
app.use("/", contactRoutes);

// Home Route
app.get("/", (req, res) => {
  res.render("index", {
    user: req.session.user || null
  });
});

// Server
app.listen(PORT, () => {
  console.log(`Restaurant website running at http://localhost:${PORT}`);
});