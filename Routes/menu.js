import express from "express";

const router = express.Router();

const menuItems = [
    {
        id: 1,
        name: "Zinger Burger",
        description: "Crispy chicken burger with cheese and special sauce.",
        price: 450,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        name: "Chicken Pizza",
        description: "Delicious chicken pizza with cheese and fresh toppings.",
        price: 850,
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        name: "Chicken Biryani",
        description: "Aromatic basmati rice with spicy chicken and traditional spices.",
        price: 350,
        image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        name: "Chicken Pasta",
        description: "Creamy pasta prepared with chicken and special herbs.",
        price: 550,
        image: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        name: "French Fries",
        description: "Crispy golden fries served with our special sauce.",
        price: 250,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        name: "Cold Drink",
        description: "Chilled refreshing soft drink.",
        price: 120,
        image: "https://images.unsplash.com/photo-1629203849820-fdd70d49c38e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        name: "Beef Burger",
        description: "Juicy beef patty with fresh vegetables and cheese.",
        price: 550,
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        name: "Chicken Shawarma",
        description: "Tender chicken wrapped with fresh salad and garlic sauce.",
        price: 300,
        image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 9,
        name: "Chicken Tikka",
        description: "Juicy grilled chicken tikka with traditional spices.",
        price: 500,
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 10,
        name: "Chicken Nuggets",
        description: "Crispy golden chicken nuggets served with dipping sauce.",
        price: 350,
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 11,
        name: "Cheese Sandwich",
        description: "Grilled sandwich filled with melted cheese and vegetables.",
        price: 320,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 12,
        name: "Chicken Chow Mein",
        description: "Stir-fried noodles with chicken and fresh vegetables.",
        price: 500,
        image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 13,
        name: "BBQ Pizza",
        description: "Smoky BBQ chicken pizza with cheese and vegetables.",
        price: 950,
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 14,
        name: "Chicken Wings",
        description: "Spicy crispy chicken wings with signature sauce.",
        price: 600,
        image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 15,
        name: "Club Sandwich",
        description: "Triple-layer sandwich with chicken, egg and fresh salad.",
        price: 550,
        image: "https://images.unsplash.com/photo-1567234669003-dce7a7a88821?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 16,
        name: "Chocolate Cake",
        description: "Rich chocolate cake with delicious chocolate cream.",
        price: 350,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 17,
        name: "Chocolate Shake",
        description: "Thick and creamy chocolate shake served chilled.",
        price: 300,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 18,
        name: "Fresh Lemonade",
        description: "Refreshing homemade lemonade with fresh lemon and mint.",
        price: 180,
        image: "https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 19,
        name: "Chicken Karahi",
        description: "Traditional spicy chicken karahi cooked with tomatoes and herbs.",
        price: 750,
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 20,
        name: "Beef Steak",
        description: "Tender grilled beef steak served with vegetables and sauce.",
        price: 1200,
        image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 21,
        name: "Chicken Fried Rice",
        description: "Fragrant fried rice with chicken, vegetables and special seasoning.",
        price: 450,
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 22,
        name: "Vegetable Pizza",
        description: "Fresh vegetable pizza loaded with cheese and herbs.",
        price: 750,
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 23,
        name: "Chicken Roll",
        description: "Soft paratha roll filled with spicy chicken and fresh salad.",
        price: 280,
        image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 24,
        name: "Beef Seekh Kebab",
        description: "Juicy grilled beef seekh kebabs with traditional spices.",
        price: 550,
        image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 25,
        name: "Chicken Soup",
        description: "Warm and comforting chicken soup with fresh vegetables.",
        price: 280,
        image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 26,
        name: "Creamy Mushroom Pasta",
        description: "Creamy pasta with mushrooms, herbs and parmesan cheese.",
        price: 650,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 27,
        name: "Chicken Alfredo",
        description: "Creamy Alfredo pasta topped with grilled chicken.",
        price: 700,
        image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 28,
        name: "Margherita Pizza",
        description: "Classic pizza with tomato sauce, mozzarella and fresh basil.",
        price: 700,
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 29,
        name: "Loaded Fries",
        description: "Crispy fries topped with cheese, chicken and special sauce.",
        price: 450,
        image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 30,
        name: "Chicken Parmesan",
        description: "Breaded chicken topped with tomato sauce and melted cheese.",
        price: 850,
        image: "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 31,
        name: "Fish Burger",
        description: "Crispy fish fillet burger with lettuce and special sauce.",
        price: 500,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 32,
        name: "Chicken Caesar Salad",
        description: "Fresh lettuce, grilled chicken, parmesan and Caesar dressing.",
        price: 450,
        image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 33,
        name: "Greek Salad",
        description: "Fresh vegetables, olives, feta cheese and herbs.",
        price: 400,
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 34,
        name: "Chicken Manchurian",
        description: "Crispy chicken tossed in a sweet and spicy Manchurian sauce.",
        price: 600,
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 35,
        name: "Chicken Chilli",
        description: "Spicy chicken cooked with peppers, onions and special sauce.",
        price: 600,
        image: "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 36,
        name: "Garlic Bread",
        description: "Freshly baked bread topped with garlic butter and herbs.",
        price: 220,
        image: "https://images.unsplash.com/photo-1573140401552-3fab0b24306f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 37,
        name: "Cheesy Garlic Bread",
        description: "Garlic bread topped with melted mozzarella cheese.",
        price: 320,
        image: "https://images.unsplash.com/photo-1573140401552-3fab0b24306f?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 38,
        name: "Onion Rings",
        description: "Crispy golden onion rings served with dipping sauce.",
        price: 280,
        image: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 39,
        name: "Vanilla Shake",
        description: "Smooth creamy vanilla milkshake served chilled.",
        price: 280,
        image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 40,
        name: "Strawberry Shake",
        description: "Fresh strawberry milkshake with creamy texture.",
        price: 300,
        image: "https://images.unsplash.com/photo-1553787499-6f9133860277?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 41,
        name: "Mango Shake",
        description: "Refreshing creamy mango shake made with fresh mangoes.",
        price: 300,
        image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 42,
        name: "Brownie",
        description: "Soft and rich chocolate brownie served fresh.",
        price: 280,
        image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 43,
        name: "Ice Cream Sundae",
        description: "Creamy ice cream topped with chocolate and delicious sauce.",
        price: 350,
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 44,
        name: "Fruit Salad",
        description: "Fresh seasonal fruits served with a light sweet dressing.",
        price: 300,
        image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 45,
        name: "Mineral Water",
        description: "Chilled bottled mineral water.",
        price: 80,
        image: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 46,
        name: "Iced Coffee",
        description: "Cold refreshing coffee with milk and ice.",
        price: 350,
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 47,
        name: "Hot Coffee",
        description: "Freshly brewed hot coffee with rich aroma.",
        price: 250,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 48,
        name: "Masala Fries",
        description: "Crispy fries tossed with our special masala seasoning.",
        price: 300,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 49,
        name: "Chicken Burger Meal",
        description: "Chicken burger served with fries and a chilled drink.",
        price: 650,
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 50,
        name: "Family Pizza",
        description: "Large family pizza loaded with chicken, cheese and fresh toppings.",
        price: 1500,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80"
    }
];

router.get("/menu", (req, res) => {

    res.render("menu", {
        menuItems,
        user: req.session.user || null
    });

});

export default router;