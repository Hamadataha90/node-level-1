const mongoose = require("mongoose");
const Schema = mongoose.Schema;






// Define the schema for the User model
  const userSchema = new Schema({
  userName: {
    type: String,
    required: true,
    unique: true
  },
  userEmail: {
    type: String,
    required: true,
    unique: true
  },
    Date: {
    type: Date,
    default: Date.now
  }
    
});


// Create a model from the schema
const User = mongoose.model("User", userSchema);



// Export the model
module.exports = User;