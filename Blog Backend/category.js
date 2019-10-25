var mongoose = require('mongoose');
var Schema = mongoose.Schema;
var t = new Schema({

    category:{
        type:String,
        require:true
     }

});

var cat = mongoose.model('categories',t);
module.exports = cat;