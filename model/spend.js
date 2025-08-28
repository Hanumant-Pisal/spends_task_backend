const mongoose = require('mongoose');


const spend = new mongoose.Schema({
    Title:{
        type:String,
        required:true
        
    },

    Amount:{
        type:Number,
        required:true
        
    },


    Category:{
        type:String,
        default:"Food",
        enum:["Food","Travel","shopping","others"]
   
        
    },

    // Date:{
    //     type:String,
    //     required:true
    // }
        
},{timestamps:true});


 module.exports = mongoose.model("spend",spend)