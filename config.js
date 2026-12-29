const fs = require('fs');
if (fs.existsSync('config.env')) require('dotenv').config({ path: './config.env' });

module.exports = {
    SESSION_ID: process.env.SESSION_ID || "vjpFBKrQ#wPYXpqKb1zLasHjMoJPEhFfck4HvbW4nzWW_C3XaWuU",
    OWNER_NUMBER: process.env.OWNER_NUMBER || "94789086040",
    CHANNEL_JID: process.env.CHANNEL_JID || "120363432902797026@newsletter",
    ADMIN_GROUP_JID: process.env.ADMIN_GROUP_JID || "120363415852991616@g.us",
    API_KEY: process.env.API_KEY || "fa9872dba14131cc868688607dd85195fd52c16e56b56c254fb1069ad2eb6b95",
    PREFIX: process.env.PREFIX || "."
};
