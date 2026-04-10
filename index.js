const express = require("express");
const app = express();
const port = 3000;
const morgan = require("morgan");
const router = require("./routers/router");


app.use(morgan("dev"));

app.set("view engine", "ejs");
app.set("views", "./views")


app.use(express.json());
app.use(express.urlencoded({
    extended: false
}));

app.use(router)

app.listen(port, () => {
    console.log(`web run in localhost:${port}`);
});