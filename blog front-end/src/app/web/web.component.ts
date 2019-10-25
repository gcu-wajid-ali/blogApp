import { Component, OnInit } from '@angular/core';
import { HttpClient,HttpHeaders } from "@angular/common/http";
import {Router} from "@angular/router";

@Component({
  selector: 'app-web',
  templateUrl: './web.component.html',
  styleUrls: ['./web.component.css']
})
export class WebComponent implements OnInit {
   mess=[];
   cat=[];
  count=0;
  cate=0;

  constructor(private http:HttpClient,private router:Router) { }

  ngOnInit() {
    this.viewblog();
    this.getcat();
    
  }
  viewblog(){
    this.http.get("http://localhost:3000/getblogs").subscribe(
      data => {
      for (const key in data) {
        if (data.hasOwnProperty(key)) {
          const element = data[key];
          this.mess.push(element);
          
        }
      }
        
       

      },
      error => {
          console.log("Error", error);
      }
  );     

  }
  loadmore()
  {
    this.count=this.count+4;
    console.log(this.count);
    this.http.get("http://localhost:3000/getblogs?skip="+this.count).subscribe(
      data => {
        for (const key in data) {
          if (data.hasOwnProperty(key)) {
            const element = data[key];
            console.log(element);
            this.mess.push(element);
            
          }
        }

      },
      error => {
          console.log("Error", error);
      }
  );  

  }
  getcat()
  {
    this.http.get("http://localhost:3000/getcat").subscribe(
      data => {
      for (const key in data) {
        if (data.hasOwnProperty(key)) {
          const element = data[key];
          this.cat.push(element);
          
        }
      }
        
       

      },
      error => {
          console.log("Error", error);
      }
  );     
      }
      loadmorecat()
      {
        this.cate=this.cate+6;
        this.http.get("http://localhost:3000/getcat?skip="+this.cate).subscribe(
          data => {
            for (const key in data) {
              if (data.hasOwnProperty(key)) {
                const element = data[key];
                console.log(element);
                this.cat.push(element);
                
              }
            }
    
          },
          error => {
              console.log("Error", error);
          }
      );  
    
      }

}
