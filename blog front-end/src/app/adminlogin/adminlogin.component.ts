import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {Router} from "@angular/router";

interface myData {
  message: string,
  token:string
}

@Component({
  selector: 'app-adminlogin',
  templateUrl: './adminlogin.component.html',
  styleUrls: ['./adminlogin.component.css']
})
export class AdminloginComponent implements OnInit {

  mess: Object;
  constructor(private http: HttpClient,private router:Router) { }

  ngOnInit() {
  }
  signin(event) {
    event.preventDefault()
    const target = event.target
    const emai = target.querySelector('#emai').value
    const passwor = target.querySelector('#passwor').value

    // post these details to API server return user info if correct
    this.http.post<myData>("http://localhost:3000/admin",
        {
            "email": emai,
            "password": passwor
        }).subscribe(
            data => {
                localStorage.setItem('token', data.token);
                let tok = localStorage.getItem('token');
                this.mess= data.message;
                setTimeout( ()=>{
                    if(this.mess=='Login as admin')
                    {
                      this.router.navigate(['blogs']);
                    }
                    }, 0)
                    setTimeout( ()=>{
                        if(this.mess=='Login as user')
                        {
                          this.router.navigate(['']);
                        }
                        }, 0)
            },
            error => {
                console.log("Error", error);
            }
        );        

}

}
