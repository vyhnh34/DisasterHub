
const mongoose = require('mongoose');

const uri = "mongodb+srv://sholafashola_db_user:xcrQpDFr95ryMXfd@cluster0.svs9ww.mongodb.net/?appName=Cluster0";

async function test() {
    try {
        console.log("Connecting...");
        await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
        console.log("Connected successfully!");
        await mongoose.connection.close();
    } catch (err) {
        console.error("Connection failed:", err);
    }
}

test();
