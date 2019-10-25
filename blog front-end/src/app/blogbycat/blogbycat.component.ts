import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient,HttpHeaders } from "@angular/common/http";
import {Router,NavigationEnd} from "@angular/router";

@Component({
  selector: 'app-blogbycat',
  templateUrl: './blogbycat.component.html',
  styleUrls: ['./blogbycat.component.css']
})
export class BlogbycatComponent implements OnInit {
  cat;
  mess;

  constructor(private route: ActivatedRoute,private http:HttpClient,private router:Router) { }

  ngOnInit() {
    this.viewblogbycat();
  }
  viewblogbycat() {
    
    this.cat=this.route.params.subscribe( params => {
      this.cat=params['cate'];
    
    // post these details to API server return user info if correct
    this.http.get("http://localhost:3000/bycat/"+this.cat).subscribe(
            data => {
              this.mess=null;
              this.mess=data;
          
                    
              
            },
            error => {
                console.log("Error", error);
            }
        );        }); 

          }

}
