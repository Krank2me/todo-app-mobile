import { CommonModule } from "@angular/common";
import { Component, OnInit, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import {
  AlertController,
  IonBackButton,
  IonButton,
  IonButtons,
  IonCard,
  IonCardContent,
  IonContent,
  IonDatetime,
  IonHeader,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonSelect,
  IonSelectOption,
  IonTextarea,
  IonTitle,
  IonToggle,
  IonToolbar,
  NavController,
} from "@ionic/angular/standalone";
import { addIcons } from "ionicons";
import { saveOutline, trashOutline } from "ionicons/icons";

import { TodoService } from "@core/services/todo.service";
import {
  Todo,
  TodoCategory,
  TodoPriority,
  UpdateTodoDto,
} from "@models/todo.model";

@Component({
  selector: "app-todo-detail",
  templateUrl: "./todo-detail.page.html",
  styleUrls: ["./todo-detail.page.scss"],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonBackButton,
    IonButton,
    IonIcon,
    IonInput,
    IonTextarea,
    IonSelect,
    IonSelectOption,
    IonDatetime,
    IonToggle,
    IonItem,
    IonLabel,
    IonCard,
    IonCardContent,
  ],
})
export class TodoDetailPage implements OnInit {
  todoId = signal<string>("");
  todo = signal<Todo | null>(null);
  editedTodo = signal<UpdateTodoDto>({});

  priorities = Object.values(TodoPriority);
  categories = Object.values(TodoCategory);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private navController: NavController,
    private todoService: TodoService,
    private alertController: AlertController
  ) {
    addIcons({ saveOutline, trashOutline });
  }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get("id");
    if (id) {
      this.todoId.set(id);
      this.loadTodo(id);
    }
  }

  loadTodo(id: string): void {
    const todo = this.todoService.getTodoById(id);
    if (todo) {
      this.todo.set(todo);
      this.editedTodo.set({
        title: todo.title,
        description: todo.description,
        completed: todo.completed,
        priority: todo.priority,
        category: todo.category,
        dueDate: todo.dueDate,
      });
    } else {
      this.goBack();
    }
  }

  async onSave(): Promise<void> {
    const edited = this.editedTodo();
    if (!edited.title?.trim()) {
      const alert = await this.alertController.create({
        header: "Error",
        message: "El título es requerido",
        buttons: ["OK"],
      });
      await alert.present();
      return;
    }

    await this.todoService.updateTodo(this.todoId(), edited);
    this.goBack();
  }

  async onDelete(): Promise<void> {
    const alert = await this.alertController.create({
      header: "Confirmar",
      message: "¿Estás seguro de eliminar esta tarea?",
      buttons: [
        {
          text: "Cancelar",
          role: "cancel",
        },
        {
          text: "Eliminar",
          role: "destructive",
          handler: async () => {
            await this.todoService.deleteTodo(this.todoId());
            this.goBack();
          },
        },
      ],
    });

    await alert.present();
  }

  goBack(): void {
    this.navController.back();
  }

  updateTitle(event: any): void {
    this.editedTodo.update((todo) => ({ ...todo, title: event.detail.value }));
  }

  updateDescription(event: any): void {
    this.editedTodo.update((todo) => ({
      ...todo,
      description: event.detail.value,
    }));
  }

  updateCompleted(event: any): void {
    this.editedTodo.update((todo) => ({
      ...todo,
      completed: event.detail.checked,
    }));
  }

  updatePriority(event: any): void {
    this.editedTodo.update((todo) => ({
      ...todo,
      priority: event.detail.value,
    }));
  }

  updateCategory(event: any): void {
    this.editedTodo.update((todo) => ({
      ...todo,
      category: event.detail.value,
    }));
  }

  updateDueDate(event: any): void {
    this.editedTodo.update((todo) => ({
      ...todo,
      dueDate: event.detail.value ? new Date(event.detail.value) : undefined,
    }));
  }

  formatDate(date: Date | undefined): string | undefined {
    if (!date) return undefined;
    return new Date(date).toISOString();
  }
}
