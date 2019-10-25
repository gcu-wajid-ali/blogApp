import { Component, OnInit } from '@angular/core';
import { HttpClient,HttpHeaders } from "@angular/common/http";
import {Router} from "@angular/router";

@Component({
  selector: 'app-delblog',
  templateUrl: './delblog.component.html',
  styleUrls: ['./delblog.component.css']
})
export class DelblogComponent implements OnInit {

  mess;
  constructor(private http:HttpClient,private router:Router) { }

  ngOnInit() {
    this.delblog();
  }
  delblog() {
    
    this.mess=null;
    const tok = localStorage.getItem('token');
    console.log("Token ", tok);
    const t='Bearer '+tok
    const headers = new HttpHeaders().set('Authorization',t);

    let user= JSON.parse(localStorage.getItem('delblog'));        

    // post these details to API server return user info if correct
    this.http.delete("http://localhost:3000/blog/"+user._id,{headers}).subscribe(
            data => {
              this.mess = data['message'];
              setTimeout( ()=>{
                if(this.mess=='Blog Deleted')
                {
                  this.router.navigate(['blogs']);
                }
                }, 1200)
            },
            error => {
                console.log("Error", error);
            }
        );        

     }

}
