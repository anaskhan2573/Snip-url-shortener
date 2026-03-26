const { createShortUrlService, getOriginalUrlService, getStatsService } = require("../services/url.service");

exports.createShortUrl = async (req, res) => {
    try {
        const { originalUrl, customUrl } = req.body;

        if (!originalUrl) {
            return res.status(400).json({ error: "originalUrl is required" });
        }

        const baseUrl = `${req.protocol}://${req.get("host")}`;
        const data = await createShortUrlService(originalUrl, baseUrl, customUrl);

        res.status(201).json(data);
    } catch (error) {
        console.error("Error creating short URL:", error);
        res.status(500).json({ error: error.message || "Internal Server Error" });
    }
};

exports.getStats = async (req, res) => {
    try {
        const stats = await getStatsService();
        res.json(stats);
    } catch (error) {
        console.error("Error fetching stats:", error);
        res.status(500).json({ error: "Could not fetch stats" });
    }
};

exports.redirectUrl = async (req, res) => {
    try {
        const { code } = req.params;
        const originalUrl = await getOriginalUrlService(code);

        if (!originalUrl) {
            return res.status(404).json({ error: "URL not found" });
        }

        res.redirect(originalUrl);
    } catch (error) {
        console.error("Error during redirect:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};