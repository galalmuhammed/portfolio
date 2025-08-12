import { Component, signal } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { Navbar } from "./navbar/navbar";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [Navbar, RouterOutlet],
  templateUrl: "./app.html",
  styleUrls: ["./app.css"],
})
export class AppComponent {
  protected readonly title = signal("portfolio");
}
