const mongoose = require("mongoose");

function connectDb() {
  mongoose
    .connect(process.env.MONGODB_URL)
    .then(() => console.log("Mongodb database connecting successfully"))
    .catch((err) =>
      console.error("faild connecting to mongodb database ", err),
    );
}

module.exports = connectDb;
