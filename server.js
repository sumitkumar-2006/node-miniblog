import express, { urlencoded } from "express";
import router from "./routers/homeRoutes.js";
import authRoute from "./routers/authRoutes.js"
import { connectDB } from "./config/db.js";
import methodOverride from "method-override";
import session from "express-session";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";

dotenv.config();
const PORT = 8000;
const app = express();

app.use(express.static("public"));
app.use(express.json());
app.use(urlencoded({extended: true}));
app.use(methodOverride("_method"));
app.use(cookieParser());
app.set('view engine', 'ejs');

connectDB();

/*
app.use(session({
    secret: "mysecretkey",
    resave: false,
    saveUninitialized: false,
    cookie:{
        maxAge: 1000*60*10
    }
}))
*/

app.use("/", authRoute);
app.use('/posts', router);

app.listen(PORT, () => {
    console.log(`Server is lisenting at PORT: ${PORT}`)
})
