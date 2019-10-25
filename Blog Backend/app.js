var mongoose = require('mongoose');
var express = require('express');
var bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const async =require('async');
const each =require('async/each');
var waterfall = require('async-waterfall');
var app=express();

app.use(bodyParser.json()); 
app.use(bodyParser.urlencoded({ extended: true })); 

var reg = require('./register.js');
var cat = require('./category.js');
var blog = require('./blog.js');
var blogcat = require('./Blog_Cat.js');
var cmnt = require('./comments.js');


mongoose.connect('mongodb://localhost:27017/BlogDB');
var db =mongoose.connection;
db.on('error',console.error.bind(console,'Conn error'));

db.on('open',function(){
console.log("Connected")});


let v='';
let c='';
app.post('/admin',function(req,res,next){
	reg.findOne({email:req.body.email, password:req.body.password}).exec().then(User => {
		if(User)
		{
				reg.findOne({ 'email': req.body.email }, '_id type username', function (err, person) {
								  if (err) return handleError(err);
								
								
                                if(person.type=='admin')
                                {	  
                                
                                    const user = {
                                        
                                                        userid:person._id,
                                                        email:req.body.email,
                                                        username:person.username
                                                        
                                                    }

                                            jwt.sign({user}, 'secretkey', { expiresIn: '30000s' }, (err, token) => {
                                                v=token;
                                                
                                                res.json({
                                                message:"Login as admin",
                                                token
                                                });
                                            });
                                }
                                else if(person.type=='user'){

                                    const user = {
                                        
                                                        userid:person._id,
                                                        email:req.body.email,
                                                        username:person.username
                
                                                        
                                                    }
                                            

                                            jwt.sign({user}, 'secretkey', { expiresIn: '30000s' }, (err, token) => {
                                                c=token;
                                                
                                                res.json({
                                                message:"Login as user",
                                                token
                                                });
                                            });
                                }
				});
			
		}
		else{
			res.json({
									  message:"Your Email Or Password Wrong Or You May be Not Registered "
									 
									});
		}
	});
});


app.post('/users',verifyToken,function(req,res,next){

    jwt.verify(req.token, 'secretkey', (err, authData) => { 
        
        if(req.token!= v){
            return res.send("Invalid Token");
        }

        else if(req.token == v)
        {

   
   
	reg.findOne({email:req.body.email}).exec().then(User => {
		if(User)
		{
			return res.json({
				message:'Mail Exist'
			});
			
		}
		else
		{
			var d= reg({
            type:req.body.type,
			username:req.body.username,
			email:req.body.email,
			password:req.body.password});

			d.save(function(err){
			if(err) throw err;
			res.json({
				message:'User Added'
			});
            });
            
        }
    });
}

  });
});



app.get('/users/:id',verifyToken,function(req,res,next){

    jwt.verify(req.token, 'secretkey', (err, authData) => {
      
        
        if(req.token!= v){
            return res.send("Invalid Token");
        }

        else if(req.token == v)
        {
		
		
		

	reg.findOne({'_id':req.params.id}, 'type username email password', function (err, persons) {

        if(typeof(persons) !== "undefined" && persons !== null )
        {
						   

       if (err) return handleError(err);
        
       res.send(persons);
        }
        else{
            res.send("Wrong ID");
        }
        
          });

        }
    });

});


app.put('/users/:id',verifyToken,function(req,res,next){

    jwt.verify(req.token, 'secretkey', (err, authData) => {
      
        
        if(req.token!= v){
            return res.send("Invalid Token");
        }

        else if(req.token == v)
        {

      


	reg.findByIdAndUpdate(req.params.id,{
        type:req.body.type,
        username:req.body.username,
        email:req.body.email,
        password:req.body.password
    }, function (err,persons) {
        
        if (err || typeof(persons) == "undefined" || persons == null)
        {
            res.send("Wrong ID");
        }
        
          else{
			  res.json({
				message:'User Updated'
			});                       
            }
        
          });


        } 
    });

});


app.delete('/users/:id',verifyToken,function(req,res,next){

    jwt.verify(req.token, 'secretkey', (err, authData) => {
      
        
        if(req.token!= v){
            return res.send("Invalid Token");
        }

        else if(req.token == v)
        {

        

	reg.findByIdAndRemove({'_id':req.params.id}, function (err,persons) {
        if (err  || typeof(persons) == "undefined" || persons == null)
        {
            res.send("Wrong ID");
        }
        
         else { 
		 res.json({
				message:'User deleted'
			});
		 }
        
        
          });


        } 
    });

});


app.get('/allusers',verifyToken,function(req,res,next){

    
 jwt.verify(req.token, 'secretkey', (err, authData) => {
      
        
    if(req.token!= v){
        return res.send("Invalid Token");
    }

    else if(req.token == v)
    {

    
	reg.find({}, 'type username email password', function (err, persons) {
        if (err) return handleError(err);
        
       res.send(persons);
        
        
          });

        } 
    });

});


app.post('/cat',verifyToken,function(req,res,next){

    
 jwt.verify(req.token, 'secretkey', (err, authData) => {
      
        
    if(req.token!= v){
        return res.send("Invalid Token");
    }

    else if(req.token == v)
    {

   


	cat.findOne({"category":req.body.category}).exec().then(User => {
		if(User)
		{
			return res.json({
				message:'Category exist'
			});
			
		}
		else
		{
			var d= cat({
                category:req.body.category
			});

			d.save(function(err){
			if(err) throw err;
			res.json({
				message:`${req.body.category} category added`
			});
            });
            
        }
    });

} 
});

});


app.get('/cat/:id',verifyToken,function(req,res,next){

    
 jwt.verify(req.token, 'secretkey', (err, authData) => {
      
        
    if(req.token!= v){
        return res.send("Invalid Token");
    }

    else if(req.token == v)
    {

   



	cat.findOne({'_id':req.params.id}, 'category ', function (err, persons) {

        if(typeof(persons) !== "undefined" && persons !== null )
        {
						   

       if (err) return handleError(err);
        
       res.send(persons);
        }
        else{
            res.send("Wrong ID");
        }
        
          });

        } 
    });

});

app.put('/cat/:id',verifyToken,function(req,res,next){

    
 jwt.verify(req.token, 'secretkey', (err, authData) => {
      
        
    if(req.token!= v){
        return res.send("Invalid Token");
    }

    else if(req.token == v)
    {

   

	cat.findByIdAndUpdate(req.params.id,{
        category:req.body.category
    }, function (err,persons) {
        
        if (err || typeof(persons) == "undefined" || persons == null )
        {
            res.send("Wrong ID");
        }
        
          else{
               res.json({message:"Category Updated"});
          
            }
        
          });


        } 
    });

});


app.delete('/cat/:id',verifyToken,function(req,res,next){


    jwt.verify(req.token, 'secretkey', (err, authData) => {
      
        
        if(req.token!= v){
            return res.send("Invalid Token");
        }

        else if(req.token == v)
        {

       

	cat.findByIdAndRemove({'_id':req.params.id}, function (err,persons) {
        if (err  || typeof(persons) == "undefined" || persons == null)
        {
            res.send("Wrong ID");
        }
        
         else { res.json({message:"Category Deleted"});}
        
        
          });

        } 
    });

});


app.get('/allcat',verifyToken,function(req,res,next){


    jwt.verify(req.token, 'secretkey', (err, authData) => {
      
        
        if(req.token!= v){
            return res.send("Invalid Token");
        }

        else if(req.token == v)
        {

        

	cat.find({}, ' category ', function (err, persons) {
        if (err) return handleError(err);
        
       res.send(persons);
        
        
          });

        } 
    });

});




app.post('/blog',verifyToken,function(req,res,next){

    
    jwt.verify(req.token, 'secretkey', (err, authData) => {
         
           
       if(req.token!= v){
           return res.send("Invalid Token");
       }
   
       else if(req.token == v)
       {
   
                  var d= blog({
                    author:authData.user.username,
                    mail:authData.user.email,
                    title:req.body.title,
                    description:req.body.description
                              });
							  
				function saveblog(callback) {
   
               d.save().then(function(){
                    callback()
                    });
			   				   
				
				}
				     
					 function savedata(){
						 
						 
							   cat.findOne({category:req.body.category }, '_id', function (err, persons) {
					
                    blog.findOne({description:req.body.description }, {}, function (err, person) {
						
                    var e= blogcat({
                    blogid:person._id,
                    catid:persons._id
                               });
                    e.save(function(err){
                    if(err) throw err;
                   
                    });
					res.json({
                   message:`${req.body.category} Blog added`
                     });
					
                            });
            
                
                
	   });
                  
                 
                 
					
			
                  }
	   async.waterfall([
	   saveblog,
	   savedata
    
], function (err) {
    // result now equals 'done'
});




   } 
   });
   
   });

   app.get('/blog/:id',verifyToken,function(req,res,next){

    
    jwt.verify(req.token, 'secretkey', (err, authData) => {
         
           
       if(req.token != v){
           return res.send("Invalid Token");
       }
   
       else if(req.token == v)
       {
   
      
   
   
   
       blog.findOne({'_id':req.params.id}, {}, function (err, persons) {
   
           if(typeof(persons) !== "undefined" && persons !== null )
           {
                              
   
          if (err) return handleError(err);
		   blogcat.findOne({ blogid:req.params.id }, {}, function (err, person) {

                  
                   cat.findOne({ _id:person.catid}, {}, function (err, perso) {
					   
                    const object2 = Object.assign({persons}, {category:perso.category});
                    res.send(object2);
                   });
                    
        
                });
           
        
           }
           else{
               res.send("Wrong ID");
           }
           
             });
   
           } 
       });
   
   });


   app.put('/blog/:id',verifyToken,function(req,res,next){

    
    jwt.verify(req.token, 'secretkey', (err, authData) => {
         
           
       if(req.token != v){
           return res.send("Invalid Token");
       }
   
       else if(req.token == v)
       {
   
      
   
       blog.findByIdAndUpdate(req.params.id,{
        title:req.body.title,
        description:req.body.description
       }, function (err,persons) {
        cat.findOne({category:req.body.category }, '_id', function (err, person) {
            var v =person._id;
            var q= { blogid:req.params.id };
            blogcat.findOneAndUpdate(q,{
                blogid:req.params.id,
                catid:v
               }, function (err, perso) { });

        });
           
           if (err || typeof(persons) == "undefined" || persons == null )
           {
               res.send("Wrong ID");
           }
           
             else{
                  res.json({message:"Blog Updated"});
             
               }
           
             });
   
   
           } 
       });
   
   });

   app.delete('/blog/:id',verifyToken,function(req,res,next){


    jwt.verify(req.token, 'secretkey', (err, authData) => {
      
        
        if(req.token != v){
            return res.send("Invalid Token");
        }

        else if(req.token == v)
        {

       

	blog.findByIdAndRemove({'_id':req.params.id}, function (err,persons) {
        if (err  || typeof(persons) == "undefined" || persons == null)
        {
            res.send("Wrong ID");
        }
        
         else { 
            blogcat.findOneAndRemove({'blogid':req.params.id}, function (err,persons) {});
             res.json({message:"Blog Deleted"});
            }
        
        
          });

        } 
    });

});


app.get('/allblog',verifyToken,function(req,res,next){


    jwt.verify(req.token, 'secretkey', (err, authData) => {
      
        
        if(req.token != v){
            return res.send("Invalid Token");
        }

        else if(req.token == v)
        {

        

	blog.find({}, {}, function (err, persons) {
        if (err) return handleError(err);
        
       res.send(persons);
        
        
          });

        } 
    });

});

app.post('/comment',verifyToken,function(req,res,next){

    jwt.verify(req.token, 'secretkey', (err, authData) => { 
        
        if(req.token!= v && req.token != c){
            return res.json({
				message:'Invalid User'
			});;
        }

        else if(req.token == v || req.token == c)
        {

   
   
	
		
			var d= cmnt({

            blogid:req.body.blogid,
			username:authData.user.username,
			comment:req.body.comment
		      });

			d.save(function(err){
			if(err) throw err;
			res.json({
				message:'Comment Added'
			});
            });
            
        
    
        }

    });
});

app.get('/comment/:id',verifyToken,function(req,res,next){

    jwt.verify(req.token, 'secretkey', (err, authData) => {
      
        
        if(req.token!= v &&  req.token != c){
            return res.send("Invalid Token");
        }

        else if(req.token == v || req.token == c)
        {
		
		
		

	cmnt.find({'blogid':req.params.id}, ' username comment date ', function (err, persons) {

        if(typeof(persons) !== "undefined" && persons !== null )
        {
						   

       if (err) return handleError(err);
        
       res.send(persons);
        }
        else{
            res.send("Wrong ID");
        }
        
          });

        }
    });

});




app.get('/getblogs',function(req,res,next){

    
		
        
    blog.find({}, {}, { sort: { _id: 'desc' },skip: parseInt(req.query.skip), limit:4  }, function(err, post) {
        const blog = [];
        // const description = [];
        post.forEach(function(item){
			item['description']=item.description.substr(0,40);
            blog.push(item);
            // blog.push('Description '+item.description.substr(0,40)+'\n')
          });
          res.send(blog);
       /*
        res.send (post[0].title+' '+post[0].description.substr(0,2)); 
       */ 
      });

});


app.get('/getcat',function(req,res,next){

    
	
   
   
    cat.find({}, {}, { sort: { _id: 'asc' }, skip: parseInt(req.query.skip), limit: 6 }, function(err, post) {
        res.send( post );
        
      });
     
      
      
      

});

app.get('/getblog/:id',function(req,res,next){

    
    let blogs;
    let category;
    let comments;
        

      blog.findOne({'_id':req.params.id},{}, function (err, persons) {
   
           if(typeof(persons) !== "undefined" && persons !== null )
           {
                              
   
          if (err) return handleError(err);
          blogs=persons;
         
           }
           else{
               res.send("Wrong ID");
           }
           
             });



             cmnt.find({'blogid':req.params.id}, {}, function (err, persons) {

                if(typeof(persons) !== "undefined" && persons !== null )
                {
                                   
        
               if (err) return handleError(err);
                
               comments=persons;
              
               
                }
               
                
                  });

                  blogcat.findOne({ blogid:req.params.id }, {}, function (err, person) {

                  
                   cat.findOne({ _id:person.catid}, {}, function (err, perso) { 
                    category=perso;
					let obj =Object.assign({blogs},{category},{comments});
                    res.send(obj);
                   });
                    
        
                });


                  

});

app.get('/bycat/:cate',function(req,res){

    let b =[];    

    cat.findOne({category:req.params.cate},{},function(err,data){
       
        blogcat.find({catid:data._id},{},function(err,person){

            async.each(person, function(oneBlog, callback) {
                blog.find({'_id':oneBlog.blogid},{},function(err,dat){
                    b.push(dat);
                    callback();
                });
            }, function(err) {
                res.send(b);
            });
         
        })  
    });
});



function verifyToken(req, res, next) {
    // Get auth header value
    const bearerHeader = req.headers['authorization'];
    // Check if bearer is undefined
    if(typeof bearerHeader !== 'undefined') {
      // Split at the space
      const bearer = bearerHeader.split(' ');
      // Get token from array
      const bearerToken = bearer[1];
      // Set the token
      req.token = bearerToken;
      // Next middleware
      next();
    } else {
      // Forbidden
      res.sendStatus(403);
    }
  
  }


app.listen(3000);