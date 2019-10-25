import { Component, OnInit } from '@angular/core';
import { HttpClient,HttpHeaders } from "@angular/common/http";
import {Router} from "@angular/router";

@Component({
  selector: 'app-category',
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.css']
})
export class CategoryComponent implements OnInit {
  
  mess;
  constructor(private http:HttpClient,private router:Router) { }

  ngOnInit() {
    this.viewcategories();
  }
  viewcategories() {
    this.mess=null;
    const tok = localStorage.getItem('token');
    console.log("Token ", tok);
    const t='Bearer '+tok
    const headers = new HttpHeaders().set('Authorization',t);
              

    // post these details to API server return user info if correct
    this.http.get("http://localhost:3000/allcat",{headers}).subscribe(
            data => {
              this.mess = data;
            },
            error => {
                console.log("Error", error);
            }
        );        

          }

          delcat(user) :void{
            localStorage.setItem('delcat',JSON.stringify(user));
            this.router.navigate(['delcategory']);
          }

          editcat(user):void{
            localStorage.setItem('editcat',JSON.stringify(user));
            this.router.navigate(['editcategory']);
          }
          viewcat(user):void{
            localStorage.setItem('viewcat',user._id);
            this.router.navigate(['viewcategory']);
          }

}
