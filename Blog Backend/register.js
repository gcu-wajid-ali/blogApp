var mongoose = require('mongoose');
var Schema = mongoose.Schema;
var tutorialschema = new Schema({

type:{
        type:String,
        require:true
     },
username:{
type:String,
require:true
    },
email:{
type:String,
require:true
    },
password:{
type:String,
require:true
    }
});

var reg = mongoose.model('register',tutorialschema);
module.exports = reg;