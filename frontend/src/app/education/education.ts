import { Component, OnInit } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-education",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./education.html",
  styleUrls: ["./education.css"],
})
export class Education implements OnInit {
  educationList: any[] = [];
  error = false;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http
      .get<any[]>("http://localhost:8000/portfolio/education/get")
      .subscribe({
        next: (data) => {
          this.educationList = data;
        },
        error: (err) => {
          console.error("Error fetching education data:", err);
          this.error = true;
        },
      });
  }
}
