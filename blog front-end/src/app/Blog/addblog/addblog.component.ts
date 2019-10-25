import { Component, OnInit } from '@angular/core';
import { HttpClient,HttpHeaders } from '@angular/common/http';
import {Router} from "@angular/router";

@Component({
  selector: 'app-addblog',
  templateUrl: './addblog.component.html',
  styleUrls: ['./addblog.component.css']
})
export class AddblogComponent implements OnInit {
  
  mess;
  cat;
  constructor(private http: HttpClient, private router: Router) { }

  ngOnInit() {
    this.viewcategories();
  }
  addblog(event) {
    event.preventDefault()
    const target = event.target
    const cat = target.querySelector('#cat').value
    const title = target.querySelector('#title').value
    const desc = target.querySelector('#desc').value


    this.mess=null;
    const tok = localStorage.getItem('token');
    console.log("Token ", tok);
    const t='Bearer '+tok
    const headers = new HttpHeaders().set('Authorization',t);

    this.http.post("http://localhost:3000/blog",
        {
            
            "title": title,
            "description": desc,
            "category": cat
        },{headers}).subscribe(
            data => {
               
                this.mess=data['message'];
                setTimeout( ()=>{
                  if(this.mess==`${cat} Blog added`)
                  {
                    this.router.navigate(['blogs']);
                  }
                  }, 1200)
               
                
            },
            error => {
                console.log("Error", error);
            }
        );        

}
viewcategories() {
  this.cat=null;
  const tok = localStorage.getItem('token');
  console.log("Token ", tok);
  const t='Bearer '+tok
  const headers = new HttpHeaders().set('Authorization',t);
            

  // post these details to API server return user info if correct
  this.http.get("http://localhost:3000/allcat",{headers}).subscribe(
          data => {
            this.cat = data;
          },
          error => {
              console.log("Error", error);
          }
      );        

        }
 



}
