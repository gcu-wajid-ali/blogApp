import { Component, OnInit } from '@angular/core';
import { HttpClient,HttpHeaders } from "@angular/common/http";
import {Router} from "@angular/router";

@Component({
  selector: 'app-categorybyid',
  templateUrl: './categorybyid.component.html',
  styleUrls: ['./categorybyid.component.css']
})
export class CategorybyidComponent implements OnInit {

  mess;
  constructor(private http:HttpClient,private router:Router) { }

  ngOnInit() {
    this.viewcat();
  }
  viewcat() {
    this.mess=null;
    const tok = localStorage.getItem('token');
    console.log("Token ", tok);
    const t='Bearer '+tok
    const headers = new HttpHeaders().set('Authorization',t);
    
    let id= localStorage.getItem('viewcat');  

    // post these details to API server return user info if correct
    this.http.get("http://localhost:3000/cat/"+id,{headers}).subscribe(
            data => {
             
              this.mess = data;
    
            },
            error => {
                console.log("Error", error);
            }
        );        

          }
      clear(){
        this.router.navigate(['category']);
      }

}
