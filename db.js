const mongoose = require("mongoose");
const atlasURI = "mongodb+srv://KABIL:Xw3ynbqdCbDME5FB@cluster0.crj3egg.mongodb.net/js-practise?retryWrites=true&w=majority&appName=Cluster0";

const connectDB = async () => {
  try {
    await mongoose.connect(atlasURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB Atlas connected");
  } catch (err) {
    console.error("MongoDB Atlas connection error:", err);
    process.exit(1);
  }
};

module.exports = connectDB;