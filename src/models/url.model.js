const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Url = sequelize.define("Url", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    originalUrl: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    shortCode: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: true
    },
    clicks: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    customUrl: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: true
    }
}, {
    tableName: "urls",
    timestamps: true
});

module.exports = Url;