const mongoose = require('mongoose');

const connection = async () => {
      try {
        await mongoose.connect('mongodb://localhost:27017/sample-ecom')
        console.log("connection success");
      }catch(err) {
        console.log(err);
        process.exit(1);
      }
};

module.exports = connection;