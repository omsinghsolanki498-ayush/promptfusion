// require("dotenv").config();  // for env ...

// const express = require("express"); // import express
// const cors = require("cors"); // for frontend connection
// const cookieParser = require("cookie-parser"); // for set cookie in browser
// // const mongoose = require("mongoose");

// const connectDb = require("./config/db");

// connectDb();

// const app = express();

// // DATABASE
// // mongoose.connect(process.env.MONGO_URI)  // mongoose connection .env URI
// // .then(() => console.log("MongoDB Connected"))
// // .catch((err) => console.log(err));


// // CORS

// app.use(cors({
//   origin: [
//     "http://localhost:5173",
//      "https://promptfusion-iota.vercel.app",
    
//   ],
//   methods: ["GET", "POST", "PUT", "DELETE"],  // api's
//   credentials: true
// }));

// // app.options("*", cors());

// app.options("/*splat", cors());


// // MIDDLEWARES
// app.use(express.json());  // for json data (middleware)

// app.use(express.urlencoded({ extended: true })); 

// app.use(cookieParser()); // cookie built after every page check cookie have or not

// // ROUTES
// app.use("/api/auth", require("./routes/AuthRoutes")); // 1

// app.use("/api/chat", require("./routes/chatRoutes")); // 2


// // test route
// app.get("/", (req, res) => {
//   res.send("Backend Running Successfully");
// });


// // SERVER
// const PORT = process.env.PORT || 3002;

// app.listen(PORT, () => {
//   console.log("Server running on port", PORT);
// });




require("dotenv").config();

const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

const connectDb = require("./config/db");

const app = express();

// CORS
app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://promptfusion-iota.vercel.app"
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

app.options("/*splat", cors());


// MIDDLEWARES
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


// ROUTES
app.use("/api/auth", require("./routes/AuthRoutes"));
app.use("/api/chat", require("./routes/chatRoutes"));


// TEST ROUTE
app.get("/", (req, res) => {
    res.send("Backend Running Successfully");
});


// SERVER
const PORT = process.env.PORT || 3002;


// CONNECT DATABASE FIRST
const startServer = async () => {
    try {
        await connectDb();

        app.listen(PORT, () => {
            console.log("Server running on port", PORT);
        });

    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
};

startServer();
