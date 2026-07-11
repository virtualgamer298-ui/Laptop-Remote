const PORT =
    process.env.PORT || 8080;
module.exports = {

    PORT: PORT,

    TIMEOUT:5000,

    RECONNECT_DELAY:3000,

    RELAY_URL:"ws://192.168.100.6:8080"

};