import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { Router } from "@angular/router";

@Component({
  selector: "app-valentine",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./valentine.component.html",
  styleUrl: "./valentine.component.css",
})
export class ValentineComponent {
  noButtonStyle = this.createRandomPosition();

  constructor(private readonly router: Router) {}

  goToMemories(): void {
    void this.router.navigate(["/memories"]);
  }

  moveNoButton(): void {
    this.noButtonStyle = this.createRandomPosition();
  }

  preventNoClick(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
  }

  private createRandomPosition(): Record<string, string> {
    const randomLeft = Math.floor(Math.random() * 60) + 20;
    const randomTop = Math.floor(Math.random() * 55) + 10;

    return {
      left: `${randomLeft}%`,
      top: `${randomTop}%`,
      transform: "translate(-50%, -50%)",
    };
  }
}
