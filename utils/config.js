const PORT =
    process.env.PORT || 8080;
const config = {

    RELAY_URL:
        "https://laptop-remote-relay-2.onrender.com"

};

module.exports = {

    PORT: PORT,

    TIMEOUT: 5000,

    RECONNECT_DELAY: 3000,

    RELAY_URL: config.RELAY_URL

};