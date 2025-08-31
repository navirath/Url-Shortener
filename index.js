const express = require("express");
const path = require('path');

const staticRoute = require("./routes/staticRouter");
const { connectToMongoDb } = require("./connect");  // connnection to mongodb
const urlRoute = require("./routes/url");  //connecting to routes
const url =  require('./models/url')    //connecting to model(userSchema)

const app = express();  //creating an instance of express
const PORT = 5001;     

connectToMongoDb('mongodb://127.0.0.1:27017/short-url') //mongod local host url
.then(() => console.log("Mongodb Connected"));

app.set("view engine", "ejs");
app.set('views', path.resolve('./views') );

app.use(express.json()); //middleware //support a json data
app.use(express.urlencoded({extended: false})); // middleware that also supports a form data

app.use("/url", urlRoute);
app.use("/", staticRoute);

app.get('/test', async (req, res) => {
    const allUrls = await url.find({});
    return res.render('home', {
        urls: allUrls,
    } )
});




app.get('url/:shortId', async (req, res) => {
    const shortId = req.params.shortId;
    const entry = await url.findOneAndUpdate({
        shortId,
    },  { $push: {
        visitHistory:{
            timestamp: Date.now(),
        }
    }});
res.redirect(entry.redirectUrl);
});

app.listen(PORT, () => console.log(`Server started at PORT : ${PORT}`));