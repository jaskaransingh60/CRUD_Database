const mongoose = require("mongoose");

function connectToDb() {
  mongoose
    .connect(
      "mongodb+srv://jaskaransingh6050_db_user:1R8dXkojkUSsBlIz@cluster0.1tpoyqr.mongodb.net/CRUD"
    )
    .then(() => {
      console.log("Connect To Db");
    });
}
module.exports = connectToDb;
