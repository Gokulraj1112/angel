import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { RouterLink } from "@angular/router";

@Component({
  selector: "app-memories",
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: "./memories.component.html",
  styleUrl: "./memories.component.css",
})
export class MemoriesComponent {
  memories = [
    {
      title: "First coffee date",
      caption: "We laughed way too much for a first date.",
      image:
        "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "City lights",
      caption: "That night the skyline felt like it was cheering for us.",
      image:
        "https://images.unsplash.com/photo-1494783367193-149034c05e8f?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Sunday picnic",
      caption: "Just us, the breeze, and way too many strawberries.",
      image:
        "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=800&q=80",
    },
  ];
}
