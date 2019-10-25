import { Component, OnInit } from '@angular/core';
import { HttpClient,HttpHeaders } from "@angular/common/http";
import {Router} from "@angular/router";

@Component({
  selector: 'app-blogs',
  templateUrl: './blogs.component.html',
  styleUrls: ['./blogs.component.css']
})
export class BlogsComponent implements OnInit {
  mess;

  constructor(private http:HttpClient,private router:Router) { }

  ngOnInit() {
    this.viewblogs();
  }

  viewblogs() {
    this.mess=null;
    const tok = localStorage.getItem('token');
    console.log("Token ", tok);
    const t='Bearer '+tok
    const headers = new HttpHeaders().set('Authorization',t);
              

    // post these details to API server return user info if correct
    this.http.get("http://localhost:3000/allblog",{headers}).subscribe(
            data => {
              this.mess = data;
            },
            error => {
                console.log("Error", error);
            }
        );        

          }

          deleteblog(user) :void{
            localStorage.setItem('delblog',JSON.stringify(user));
            this.router.navigate(['delblog']);
          }

          editblog(user):void{
            localStorage.setItem('editblog',JSON.stringify(user));
            this.router.navigate(['editblog']);
          }
          viewblog(user):void{
            localStorage.setItem('blogid',user._id);
            this.router.navigate(['viewblog']);
          }

}
