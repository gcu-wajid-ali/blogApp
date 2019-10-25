import { Component, OnInit } from '@angular/core';
import { HttpClient,HttpHeaders } from "@angular/common/http";
import {Router} from "@angular/router";

@Component({
  selector: 'app-editcategory',
  templateUrl: './editcategory.component.html',
  styleUrls: ['./editcategory.component.css']
})
export class EditcategoryComponent implements OnInit {

  mess;
  user;

  constructor(private http:HttpClient,private router:Router) { 

  }

  ngOnInit() {
    this.showcat();
  }
  editcat(event) {
    this.mess=null;

    event.preventDefault()
    const target = event.target
    const cate = target.querySelector('#cat').value
    

    const tok = localStorage.getItem('token');
    console.log("Token ", tok);
    const t='Bearer '+tok
    const headers = new HttpHeaders().set('Authorization',t);

    let user= JSON.parse(localStorage.getItem('editcat'));        

    // post these details to API server return user info if correct
    this.http.put("http://localhost:3000/cat/"+user._id,
    {
        
        "category": cate
    },{headers}).subscribe(
            data => {
              this.mess =data['message'];
              setTimeout( ()=>{
                if(this.mess=='Category Updated')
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


   showcat(){
    this.user= JSON.parse(localStorage.getItem('editcat'));
  
   }

}
