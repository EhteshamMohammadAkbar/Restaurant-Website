import express from "express";

const router = express.Router();

router.get("/cart", (req, res) => {
    res.render("cart");
});

export default router;