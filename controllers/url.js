const  shortid  = require("shortid");
const url = require('../models/url');




async function generateShortUrl(req, res) {
    
    const body = req.body;
    if(!body.url) return res.status(400).json({error: "url is required"});

    const shortId = shortid();

    await url.create({
        shortId: shortId,
        redirectUrl: body.url,
        visitHistory: [],

    });
    
    console.log("Incoming body :  ", req.body);
    
    
    return res.json({id: shortId});
}


async function handleGetAnalytics(req, res){
    const shortId = req.params.shortId;
    const result = await url.findOne({shortId})

    return res.json({totalClicks: result.visitHistory.length, analytics: result.visitHistory});
}

module.exports = {
    generateShortUrl,
    handleGetAnalytics,
}