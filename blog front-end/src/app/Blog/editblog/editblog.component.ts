import { Component, OnInit } from '@angular/core';
import { HttpClient,HttpHeaders } from "@angular/common/http";
import {Router} from "@angular/router";

@Component({
  selector: 'app-editblog',
  templateUrl: './editblog.component.html',
  styleUrls: ['./editblog.component.css']
})
export class EditblogComponent implements OnInit {

  mess;
  blog;
  cat;
  constructor(private http:HttpClient,private router:Router) { }

  ngOnInit() {
    this.showblog();
    this.viewcategories();
  }
  editblog(event) {
    this.mess=null;

    event.preventDefault()
    const target = event.target
    const cat = target.querySelector('#cat').value
    const title = target.querySelector('#title').value
    const desc = target.querySelector('#desc').value

    const tok = localStorage.getItem('token');
    console.log("Token ", tok);
    const t='Bearer '+tok
    const headers = new HttpHeaders().set('Authorization',t);

    let user= JSON.parse(localStorage.getItem('editblog'));        

    // post these details to API server return user info if correct
    this.http.put("http://localhost:3000/blog/"+user._id,
    {
            
      "title": title,
      "description": desc,
      "category": cat
  },{headers}).subscribe(
            data => {
              this.mess =data['message'];
              setTimeout( ()=>{
                if(this.mess=='Blog Updated')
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


   showblog(){
    this.blog= JSON.parse(localStorage.getItem('editblog'));
  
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
