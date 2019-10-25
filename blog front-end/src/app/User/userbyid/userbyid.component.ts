import { Component, OnInit } from '@angular/core';
import { HttpClient,HttpHeaders } from "@angular/common/http";
import {Router} from "@angular/router";

@Component({
  selector: 'app-userbyid',
  templateUrl: './userbyid.component.html',
  styleUrls: ['./userbyid.component.css']
})
export class UserbyidComponent implements OnInit {
  mess;

  constructor(private http:HttpClient,private router:Router) { }

  ngOnInit() {
    this.viewuser();
  }

  viewuser() {
    this.mess=null;
    const tok = localStorage.getItem('token');
    console.log("Token ", tok);
    const t='Bearer '+tok
    const headers = new HttpHeaders().set('Authorization',t);
    
    let id= localStorage.getItem('userid');  

    // post these details to API server return user info if correct
    this.http.get("http://localhost:3000/users/"+id,{headers}).subscribe(
            data => {
              this.mess = data;
              console.log(data);
            },
            error => {
                console.log("Error", error);
            }
        );        

          }
      clear(){
        this.router.navigate(['users']);
      }

}
