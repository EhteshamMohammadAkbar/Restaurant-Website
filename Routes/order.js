import express from "express";
import fs from "fs";

const router = express.Router();

router.post("/order", (req, res) => {

    console.log("ORDER REQUEST RECEIVED");
    console.log(req.body);

    try {

        const ordersFile = "./Data/orders.json";

        const orders = JSON.parse(
            fs.readFileSync(ordersFile, "utf-8")
        );

        const newOrder = {
            id: Date.now(),
            customerName: req.body.customerName,
            phone: req.body.phone,
            address: req.body.address,
            items: req.body.items,
            total: req.body.total,
            status: "Pending",
            date: new Date().toLocaleString()
        };

        orders.push(newOrder);

        fs.writeFileSync(
            ordersFile,
            JSON.stringify(orders, null, 2)
        );

        console.log("ORDER SAVED SUCCESSFULLY");

        res.json({
            success: true,
            message: "Order placed successfully!"
        });

    } catch (error) {

        console.error("ORDER ERROR:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

});

export default router;