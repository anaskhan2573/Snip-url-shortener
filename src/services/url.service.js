const { Op } = require("sequelize");
const Url = require("../models/url.model");
const { encode } = require("../utils/base62");

const createShortUrlService = async (originalUrl, baseUrl, customUrl = null) => {
    // 1. Check if the same customUrl exists
    if (customUrl) {
        const existingCustom = await Url.findOne({ where: { customUrl } });
        if (existingCustom) {
            throw new Error("Custom URL is already taken");
        }
    }

    // 2. Check if the original URL already exists (WITHOUT a custom URL)
    let existing = await Url.findOne({
        where: {
            originalUrl,
            customUrl: null // Only return if it's a standard auto-gen link
        }
    });

    if (existing && !customUrl) {
        return {
            ...existing.toJSON(),
            shortUrl: `${baseUrl}/${existing.shortCode}`
        };
    }

    // 3. Create the record
    const newUrl = await Url.create({ originalUrl, customUrl });

    // 4. Handle shortCode generation
    if (customUrl) {
        // If customUrl is provided, we can either leave shortCode null 
        // OR use the customUrl as the shortCode for simple redirect logic.
        newUrl.shortCode = customUrl;
    } else {
        newUrl.shortCode = encode(newUrl.id);
    }

    await newUrl.save();

    return {
        ...newUrl.toJSON(),
        shortUrl: `${baseUrl}/${newUrl.shortCode}`
    };
};

const getOriginalUrlService = async (code) => {
    const url = await Url.findOne({
        where: {
            [Op.or]: [
                { shortCode: code },
                { customUrl: code }
            ]
        }
    });

    if (!url) return null;

    url.clicks += 1;
    await url.save();

    return url.originalUrl;
};

const getStatsService = async () => {
    const totalLinks = await Url.count();
    const totalClicks = await Url.sum("clicks") || 0;

    return {
        totalLinks,
        totalClicks
    };
};

module.exports = {
    createShortUrlService,
    getOriginalUrlService,
    getStatsService
};