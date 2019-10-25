import { Component, OnInit } from '@angular/core';
import { HttpClient,HttpHeaders } from "@angular/common/http";
import {Router} from "@angular/router";

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
  mess;

  constructor(private http:HttpClient,private router:Router) { }

  ngOnInit() {
    
    this.viewusers();
  }

  viewusers() {
    this.mess=null;
    const tok = localStorage.getItem('token');
    console.log("Token ", tok);
    const t='Bearer '+tok
    const headers = new HttpHeaders().set('Authorization',t);
              

    // post these details to API server return user info if correct
    this.http.get("http://localhost:3000/allusers",{headers}).subscribe(
            data => {
              this.mess = data;
            },
            error => {
                console.log("Error", error);
            }
        );        

          }

          deleteUser(user) :void{
            localStorage.setItem('deluser',JSON.stringify(user));
            this.router.navigate(['deluser']);
          }

          editUser(user):void{
            localStorage.setItem('editUser',JSON.stringify(user));
            this.router.navigate(['edituser']);
          }
          viewuser(user):void{
            localStorage.setItem('userid',user._id);
            this.router.navigate(['userbyid']);
          }

}
