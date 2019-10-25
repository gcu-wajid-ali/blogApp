import { Component, OnInit } from '@angular/core';
import { HttpClient,HttpHeaders } from "@angular/common/http";
import {Router} from "@angular/router";

@Component({
  selector: 'app-edituser',
  templateUrl: './edituser.component.html',
  styleUrls: ['./edituser.component.css']
})
export class EdituserComponent implements OnInit {

  mess;
  user;

  constructor(private http:HttpClient,private router:Router) { }

  ngOnInit() {

    this.showuser();
  }

  edituser(event) {
    this.mess=null;

    event.preventDefault()
    const target = event.target
    const type = target.querySelector('#type').value
    const username = target.querySelector('#username').value
    const email = target.querySelector('#email').value
    const password = target.querySelector('#password').value

    const tok = localStorage.getItem('token');
    console.log("Token ", tok);
    const t='Bearer '+tok
    const headers = new HttpHeaders().set('Authorization',t);

    let user= JSON.parse(localStorage.getItem('editUser'));        

    // post these details to API server return user info if correct
    this.http.put("http://localhost:3000/users/"+user._id,
    {
        "type": type,
        "username": username,
        "email": email,
        "password": password
    },{headers}).subscribe(
            data => {
              this.mess =data['message'];
              setTimeout( ()=>{
                if(this.mess=='User Updated')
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


   showuser(){
    this.user= JSON.parse(localStorage.getItem('editUser'));
  
   }

}
