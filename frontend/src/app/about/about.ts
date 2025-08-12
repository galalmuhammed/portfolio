import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { HttpClientModule, HttpClient } from "@angular/common/http";

@Component({
  selector: "app-about",
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: "./about.html",
  styleUrls: ["./about.css"],
})
export class AboutComponent implements OnInit {
  aboutData: any = {};

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.http
      .get("http://localhost:8000/portfolio/aboutme/get")
      .subscribe((data: any) => {
        if (Array.isArray(data) && data.length > 0) {
          this.aboutData = data[0];
        } else {
          this.aboutData = data;
        }
      });
  }

  getImageUrl() {
    return `http://localhost:8000/${this.aboutData.image}`;
  }
}
