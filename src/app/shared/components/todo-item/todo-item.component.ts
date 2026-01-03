import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Input, Output } from "@angular/core";
import {
  IonBadge,
  IonButton,
  IonCheckbox,
  IonIcon,
  IonItem,
  IonItemOption,
  IonItemOptions,
  IonItemSliding,
  IonLabel,
} from "@ionic/angular/standalone";
import { Todo, TodoPriority } from "@models/todo.model";
import { addIcons } from "ionicons";
import { calendar, create, trash } from "ionicons/icons";

@Component({
  selector: "app-todo-item",
  templateUrl: "./todo-item.component.html",
  styleUrls: ["./todo-item.component.scss"],
  standalone: true,
  imports: [
    CommonModule,
    IonItem,
    IonLabel,
    IonCheckbox,
    IonBadge,
    IonIcon,
    IonButton,
    IonItemSliding,
    IonItemOptions,
    IonItemOption,
  ],
})
export class TodoItemComponent {
  @Input() todo!: Todo;
  @Output() toggle = new EventEmitter<string>();
  @Output() delete = new EventEmitter<string>();
  @Output() edit = new EventEmitter<string>();

  constructor() {
    addIcons({ trash, create, calendar });
  }

  onToggle(): void {
    this.toggle.emit(this.todo.id);
  }

  onDelete(): void {
    this.delete.emit(this.todo.id);
  }

  onEdit(): void {
    this.edit.emit(this.todo.id);
  }

  getPriorityColor(priority: TodoPriority): string {
    const colors = {
      [TodoPriority.LOW]: "success",
      [TodoPriority.MEDIUM]: "warning",
      [TodoPriority.HIGH]: "danger",
      [TodoPriority.URGENT]: "danger",
    };
    return colors[priority];
  }

  getCategoryColor(category: string): string {
    const colors: Record<string, string> = {
      personal: "primary",
      work: "secondary",
      shopping: "tertiary",
      health: "success",
      other: "medium",
    };
    return colors[category] || "medium";
  }

  isOverdue(): boolean {
    if (!this.todo.dueDate || this.todo.completed) return false;
    return new Date(this.todo.dueDate) < new Date();
  }

  formatDate(date: Date): string {
    const d = new Date(date);
    return d.toLocaleDateString("es-ES", { month: "short", day: "numeric" });
  }
}
