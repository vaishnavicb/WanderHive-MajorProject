const { required } = require("joi");
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passposrtLocalMongoose = require("passport-local-mongoose");

const userSchema= new Schema({
    email:{
        type:String,
        required: true,
    },
});

userSchema.plugin(passposrtLocalMongoose);  //this adds automatically username and password field with hashing & salting

module.exports= mongoose.model("User", userSchema);