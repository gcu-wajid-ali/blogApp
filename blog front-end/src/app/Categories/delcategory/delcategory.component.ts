import { Component, OnInit } from '@angular/core';
import { HttpClient,HttpHeaders } from "@angular/common/http";
import {Router} from "@angular/router";

@Component({
  selector: 'app-delcategory',
  templateUrl: './delcategory.component.html',
  styleUrls: ['./delcategory.component.css']
})
export class DelcategoryComponent implements OnInit {

  mess:Object;
  constructor(private http:HttpClient,private router:Router) { }

  ngOnInit() {
    this.delcat();
  }

  delcat() {
    
    this.mess=null;
    const tok = localStorage.getItem('token');
    console.log("Token ", tok);
    const t='Bearer '+tok
    const headers = new HttpHeaders().set('Authorization',t);

    let user= JSON.parse(localStorage.getItem('delcat'));        

    // post these details to API server return user info if correct
    this.http.delete("http://localhost:3000/cat/"+user._id,{headers}).subscribe(
            data => {
              this.mess = data['message'];
              setTimeout( ()=>{
                if(this.mess=='Category Deleted')
                {
                  this.router.navigate(['category']);
                }
                }, 1200)
            },
            error => {
                console.log("Error", error);
            }
        );        

     }

}
