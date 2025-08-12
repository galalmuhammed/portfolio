import { Component } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

@Component({
  selector: "app-contact",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./contact.html",
  styleUrls: ["./contact.css"],
})
export class Contact {
  name: string = "";
  email: string = "";
  message: string = "";
  successMessage: string = "";
  errorMessage: string = "";

  constructor(private http: HttpClient) {}

  onSubmit() {
    if (!this.name || !this.email || !this.message) {
      this.errorMessage = "All fields are required.";
      this.successMessage = "";
      return;
    }

    this.http
      .post("http://localhost:8000/portfolio/contact/add", {
        name: this.name,
        email: this.email,
        message: this.message,
      })
      .subscribe({
        next: (res: any) => {
          this.successMessage = "Message sent successfully!";
          this.errorMessage = "";
          this.name = "";
          this.email = "";
          this.message = "";
        },
        error: (err) => {
          console.error(err);
          this.errorMessage = "Failed to send message.";
          this.successMessage = "";
        },
      });
  }
}
