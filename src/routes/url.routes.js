const express = require("express");
const router = express.Router();

const {
    createShortUrl,
    redirectUrl,
    getStats
} = require("../controllers/url.controller");

router.post("/shorten", createShortUrl); // IMPORTANT
router.get("/stats", getStats);
router.get("/:code", redirectUrl);

module.exports = router;