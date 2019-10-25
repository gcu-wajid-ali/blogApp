var mongoose = require('mongoose');
var Schema = mongoose.Schema;
var t = new Schema({

blogid:{
        type:String,
        require:true
     },
catid:{
        type:String,
        require:true
     }

});

var blogcat = mongoose.model('BlogCat',t);
module.exports = blogcat;