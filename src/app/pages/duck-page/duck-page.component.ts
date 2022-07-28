import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Duck } from 'src/models/duck';

@Component({
  selector: 'app-duck-page',
  templateUrl: './duck-page.component.html',
  styleUrls: ['./duck-page.component.css']
})
export class DuckPageComponent implements OnInit {
  duck: Duck = { url: "", message: "" };
  ducks = [];
  constructor(private http: HttpClient) { }
  private _error: string = "error";

  currentDuck: Duck = {
    url: "string url",
    message: "string message"

  }
  ngOnInit(): void {


  }

  public findDuck(): Duck {
    this.http.get<Duck>('https://www.boredapi.com/api/activity')
      .subscribe({
        next: (duckData: Duck) => {
          this.duck = duckData;
          console.log(this.duck.url);
          
          return this.duck
        }, error: (error: HttpErrorResponse) => {
          this._error = error.message;
          return this.duck
        }
      })
    return this.duck
  }


}
