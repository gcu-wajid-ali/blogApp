import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient,HttpHeaders } from "@angular/common/http";
import {Router,NavigationEnd} from "@angular/router";
@Component({
  selector: 'app-blog-detail',
  templateUrl: './blog-detail.component.html',
  styleUrls: ['./blog-detail.component.css']
})
export class BlogDetailComponent implements OnInit {
   id;
   blog;
   cat;
   cmnt;
   mess;
 

  constructor(  private route: ActivatedRoute,private http:HttpClient,private router:Router) { 
   
  }

  ngOnInit() {   
    this.viewblog();   
   
  }
  viewblog() {
    this.id=this.route.params.subscribe( params => {
      console.log(params['id']);
      this.id=params['id'];
         
      localStorage.setItem('blogi',this.id);
    
    // post these details to API server return user info if correct
    this.http.get("http://localhost:3000/getblog/"+this.id).subscribe(
            data => {
              console.log(data); 
              this.blog=data['blogs'];
              this.cat=data['category']; 
              this.cmnt=data['comments'];     
              
            },
            error => {
                console.log("Error", error);
            }
        );        }); 

          }

    addcmnt(event){
      event.preventDefault()
    const target = event.target
    const id = target.querySelector('#id').value
    const comment = target.querySelector('#cmnt').value

    const tok = localStorage.getItem('token');
    console.log("Token ", tok);
    const t='Bearer '+tok
    const headers = new HttpHeaders().set('Authorization',t);

    this.http.post("http://localhost:3000/comment",
    {
      "blogid": id,
      "comment": comment   
  },{headers}).subscribe(
            data => {
              this.mess=data['message'];

              setTimeout( ()=>{
                if(this.mess=='Comment Added')
                {
                  this.router.navigate(['']);
                }
                }, 1200)                  
              
               
                
            },
            error => {
                console.log("Error", error);
            }
        );
       
    }
    back(){
      this.router.navigate(['']);
    }
        

  

  

}
