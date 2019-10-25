var mongoose = require('mongoose');
var Schema = mongoose.Schema;
var t = new Schema({

blogid:{
        type:String,
        require:true
     },
username:{
        type:String,
        require:true
     },
comment:{
        type:String,
        require:true
     },
date: { 
    type: Date, 
    default: Date.now 
}


});

var cmnt = mongoose.model('Comments',t);
module.exports = cmnt;