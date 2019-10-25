var mongoose = require('mongoose');
var Schema = mongoose.Schema;
var t = new Schema({


author:{
        type:String,
        require:true
     },
mail:{
        type:String,
        require:true
     },
title:{
        type:String,
        require:true
     },
description:{
        type:String,
        require:true
     },
date: { 
    type: Date, 
    default: Date.now 
}

});

var blog = mongoose.model('Blog',t);
module.exports = blog;