import { Component, OnInit } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-projects",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./projects.html",
  styleUrls: ["./projects.css"],
})
export class Projects implements OnInit {
  projects: any[] = [];
  error = false;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http
      .get<any[]>("http://localhost:8000/portfolio/projects/get")
      .subscribe({
        next: (data) => {
          this.projects = data.filter((p) => !p.isDeleted);
        },
        error: (err) => {
          console.error("Error fetching projects:", err);
          this.error = true;
        },
      });
  }
}
