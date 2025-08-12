import { Component, OnInit } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { CommonModule } from "@angular/common"; 

@Component({
  selector: "app-home",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./home.html",
  styleUrls: ["./home.css"],
})
export class Home implements OnInit {
  name = "";
  title = "";
  tagline = "";
  error = false;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http
      .get<any[]>("http://localhost:8000/portfolio/landing/get")
      .subscribe({
        next: (data) => {
          if (data.length > 0) {
            this.name = data[0].name;
            this.title = data[0].title;
            this.tagline = data[0].tagline;
          }
        },
        error: (err) => {
          console.error("Error fetching landing data:", err);
          this.error = true;
        },
      });
  }
}
