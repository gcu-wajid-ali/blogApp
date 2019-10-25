import { Component, OnInit } from '@angular/core';
import { HttpClient,HttpHeaders } from "@angular/common/http";
import {Router} from "@angular/router";
@Component({
  selector: 'app-deluser',
  templateUrl: './deluser.component.html',
  styleUrls: ['./deluser.component.css']
})
export class DeluserComponent implements OnInit {

  mess;

  constructor(private http:HttpClient,private router:Router) { }

  ngOnInit() {
    this.deluser();
  }

  deluser() {
    
    this.mess=null;
    const tok = localStorage.getItem('token');
    console.log("Token ", tok);
    const t='Bearer '+tok
    const headers = new HttpHeaders().set('Authorization',t);

    let user= JSON.parse(localStorage.getItem('deluser'));        

    // post these details to API server return user info if correct
    this.http.delete("http://localhost:3000/users/"+user._id,{headers}).subscribe(
            data => {
              this.mess = data['message'];
              setTimeout( ()=>{
                if(this.mess=='User deleted')
                {
                  this.router.navigate(['users']);
                }
                }, 1200)
            },
            error => {
                console.log("Error", error);
            }
        );        

     }

}
