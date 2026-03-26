const Url = require("./src/models/url.model");
const { connectDB } = require("./src/config/db");

async function checkData() {
    await connectDB();
    const urls = await Url.findAll();
    console.log(JSON.stringify(urls, null, 2));
    process.exit();
}

checkData();
