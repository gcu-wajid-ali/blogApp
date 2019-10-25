import { Component, OnInit } from '@angular/core';
import { HttpClient,HttpHeaders } from '@angular/common/http';
import {Router} from "@angular/router";

@Component({
  selector: 'app-adduser',
  templateUrl: './adduser.component.html',
  styleUrls: ['./adduser.component.css']
})
export class AdduserComponent implements OnInit {
  mess;

  constructor(private http: HttpClient, private router: Router) { }

  ngOnInit() {
  }
  adduser(event) {
    event.preventDefault()
    const target = event.target
    const type = target.querySelector('#type').value
    const username = target.querySelector('#username').value
    const email = target.querySelector('#email').value
    const password = target.querySelector('#password').value

    this.mess=null;
    const tok = localStorage.getItem('token');
    console.log("Token ", tok);
    const t='Bearer '+tok
    const headers = new HttpHeaders().set('Authorization',t);

    this.http.post("http://localhost:3000/users",
        {
            "type": type,
            "username": username,
            "email": email,
            "password": password
        },{headers}).subscribe(
            data => {
               
                this.mess=data['message'];
                setTimeout( ()=>{
                  if(this.mess=='User Added')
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
