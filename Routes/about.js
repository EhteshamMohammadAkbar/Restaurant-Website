import express from "express";

const router = express.Router();

const aboutData = {
    title: "Delicious Food, Made With Love",

    description:
        "Welcome to Foodie House, your favorite destination for delicious and freshly prepared meals. We believe great food brings people together.",

    features: [
        {
            icon: "🍔",
            title: "Fresh Food",
            description: "Fresh ingredients in every meal."
        },
        {
            icon: "⚡",
            title: "Fast Service",
            description: "Quick preparation and delivery."
        },
        {
            icon: "⭐",
            title: "Best Quality",
            description: "Quality food at reasonable prices."
        },
        {
            icon: "❤️",
            title: "Made With Love",
            description: "Prepared with passion and care."
        }
    ]
};

router.get("/", (req, res) => {

    res.render("index", {
        about: aboutData,
        user: req.session.user || null
    });

});

export default router;