import express from "express";
import fs from "fs";

const router = express.Router();

router.get("/admin", (req, res) => {

    const orders = JSON.parse(
        fs.readFileSync("./Data/orders.json", "utf-8")
    );

    const customers = JSON.parse(
        fs.readFileSync("./Data/customers.json", "utf-8")
    );

    res.render("admin", {
        orders,
        customers
    });

});

export default router;