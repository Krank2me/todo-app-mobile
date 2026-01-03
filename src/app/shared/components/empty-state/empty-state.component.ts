import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";
import { IonIcon } from "@ionic/angular/standalone";
import { addIcons } from "ionicons";
import { checkmarkDoneCircle } from "ionicons/icons";

@Component({
  selector: "app-empty-state",
  templateUrl: "./empty-state.component.html",
  styleUrls: ["./empty-state.component.scss"],
  standalone: true,
  imports: [CommonModule, IonIcon],
})
export class EmptyStateComponent {
  @Input() icon: string = "checkmark-done-circle";
  @Input() title: string = "No hay tareas";
  @Input() message: string = "Comienza agregando una nueva tarea";

  constructor() {
    addIcons({ checkmarkDoneCircle });
  }
}
