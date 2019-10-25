import { Component, OnInit } from '@angular/core';
import { HttpClient,HttpHeaders } from "@angular/common/http";
import {Router} from "@angular/router";

@Component({
  selector: 'app-blogbyid',
  templateUrl: './blogbyid.component.html',
  styleUrls: ['./blogbyid.component.css']
})
export class BlogbyidComponent implements OnInit {
  mess;
  cat;

  constructor(private http:HttpClient,private router:Router) { }

  ngOnInit() {
    this.viewblog();
  }
  viewblog() {
    this.mess=null;
    const tok = localStorage.getItem('token');
    console.log("Token ", tok);
    const t='Bearer '+tok
    const headers = new HttpHeaders().set('Authorization',t);
    
    let id= localStorage.getItem('blogid');  

    // post these details to API server return user info if correct
    this.http.get("http://localhost:3000/blog/"+id,{headers}).subscribe(
            data => {
              this.mess = data['persons'];
              this.cat =  data['category'];
              
            },
            error => {
                console.log("Error", error);
            }
        );        

          }
      clear(){
        this.router.navigate(['blogs']);
      }

}
