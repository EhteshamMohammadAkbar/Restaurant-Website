import express from "express";
import fs from "fs";

const router = express.Router();

router.get("/contact", (req, res) => {

    res.render("contact", {
        user: req.session.user || null,
        success: null,
        error: null
    });

});

router.post("/contact", (req, res) => {

    try {

        const messagesFile = "./Data/messages.json";

        const messages = JSON.parse(
            fs.readFileSync(messagesFile, "utf-8")
        );

        const newMessage = {
            id: Date.now(),
            name: req.body.name,
            email: req.body.email,
            phone: req.body.phone,
            message: req.body.message,
            date: new Date().toLocaleString()
        };

        messages.push(newMessage);

        fs.writeFileSync(
            messagesFile,
            JSON.stringify(messages, null, 2)
        );

        res.render("contact", {
            user: req.session.user || null,
            success: "Message sent successfully!",
            error: null
        });

    } catch (error) {

        console.log(error);

        res.render("contact", {
            user: req.session.user || null,
            success: null,
            error: error.message
        });

    }

});

export default router;