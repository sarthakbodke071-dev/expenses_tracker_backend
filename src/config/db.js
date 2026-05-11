const mongoose = require("mongoose");
connect_db = async() => {
    try{
        await mongoose.connect(process.env.db_url);
        console.log("DB connect")
    }catch(error) {
        console.log(error)
    }
}
module.exports = connect_db;
