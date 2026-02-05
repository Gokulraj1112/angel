import { Routes } from "@angular/router";
import { ValentineComponent } from "./components/valentine/valentine.component";
import { MemoriesComponent } from "./components/memories/memories.component";

export const routes: Routes = [
  {
    path: "",
    component: ValentineComponent,
  },
  {
    path: "memories",
    component: MemoriesComponent,
  },
];
