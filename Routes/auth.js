import express from "express";
import fs from "fs";

const router = express.Router();

const customersFile = "./Data/customers.json";

// Signup page
router.get("/signup", (req, res) => {
    res.render("signup");
});

// Signup form submit
router.post("/signup", (req, res) => {
    const { name, email, password } = req.body;

    const customers = JSON.parse(
        fs.readFileSync(customersFile, "utf-8")
    );

    const existingCustomer = customers.find(
        customer => customer.email === email
    );

    if (existingCustomer) {
        return res.send("Email already registered!");
    }

    const newCustomer = {
        id: Date.now(),
        name,
        email,
        password
    };

    customers.push(newCustomer);

    fs.writeFileSync(
        customersFile,
        JSON.stringify(customers, null, 2)
    );

    res.redirect("/login");
});

// Login page
router.get("/login", (req, res) => {
    res.render("login");
});

// Login
router.post("/login", (req, res) => {
    const { email, password } = req.body;

    const customers = JSON.parse(
        fs.readFileSync(customersFile, "utf-8")
    );

    const customer = customers.find(
        customer =>
            customer.email === email &&
            customer.password === password
    );

    if (!customer) {
        return res.send("Invalid email or password!");
    }

    req.session.user = {
        id: customer.id,
        name: customer.name,
        email: customer.email
    };

    res.redirect("/");
});

// Logout
router.get("/logout", (req, res) => {
    req.session.destroy(() => {
        res.redirect("/");
    });
});

export default router;