const mongoose = require("mongoose");
const Schema = mongoose.Schema;






// Define a schema for the userconst userSchema = new Schema({
  const userSchema = new Schema({
  userName: {
    type: String},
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