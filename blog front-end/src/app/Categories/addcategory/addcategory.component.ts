import { Component, OnInit } from '@angular/core';
import { HttpClient,HttpHeaders } from '@angular/common/http';
import {Router} from "@angular/router";

@Component({
  selector: 'app-addcategory',
  templateUrl: './addcategory.component.html',
  styleUrls: ['./addcategory.component.css']
})
export class AddcategoryComponent implements OnInit {

  mess;
  constructor(private http: HttpClient, private router: Router) { }

  ngOnInit() {
  }

  addcat(event) {
    event.preventDefault()
    const target = event.target
    const cat= target.querySelector('#category').value

    this.mess=null;
    const tok = localStorage.getItem('token');
    console.log("Token ", tok);
    const t='Bearer '+tok
    const headers = new HttpHeaders().set('Authorization',t);

    this.http.post("http://localhost:3000/cat",
        {
            "category": cat
           
        },{headers}).subscribe(
            data => {
                this.mess=data['message'];
                setTimeout( ()=>{
                  if(this.mess==`${cat} category added`)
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
