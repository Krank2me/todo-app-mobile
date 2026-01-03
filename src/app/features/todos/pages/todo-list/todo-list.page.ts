import { CommonModule } from "@angular/common";
import { Component, computed, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Router } from "@angular/router";
import {
  AlertController,
  IonBadge,
  IonButton,
  IonButtons,
  IonChip,
  IonContent,
  IonFab,
  IonFabButton,
  IonHeader,
  IonIcon,
  IonLabel,
  IonList,
  IonRefresher,
  IonRefresherContent,
  IonSearchbar,
  IonSegment,
  IonSegmentButton,
  IonTitle,
  IonToolbar,
} from "@ionic/angular/standalone";
import { addIcons } from "ionicons";
import {
  add,
  checkmarkOutline,
  closeOutline,
  filterOutline,
  statsChartOutline,
} from "ionicons/icons";

import { TodoService } from "@core/services/todo.service";
import { TodoCategory, TodoPriority } from "@models/todo.model";
import { EmptyStateComponent } from "@shared/components/empty-state/empty-state.component";
import { TodoItemComponent } from "@shared/components/todo-item/todo-item.component";

@Component({
  selector: "app-todo-list",
  templateUrl: "./todo-list.page.html",
  styleUrls: ["./todo-list.page.scss"],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonFab,
    IonFabButton,
    IonIcon,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonSearchbar,
    IonList,
    IonRefresher,
    IonRefresherContent,
    IonChip,
    IonBadge,
    IonButtons,
    IonButton,
    TodoItemComponent,
    EmptyStateComponent,
  ],
})
export class TodoListPage {
  currentSegment = signal<"all" | "pending" | "completed">("all");

  searchTerm = signal<string>("");
  showFilters = signal<boolean>(false);

  selectedPriority = signal<TodoPriority | undefined>(undefined);
  selectedCategory = signal<TodoCategory | undefined>(undefined);

  priorities = Object.values(TodoPriority);
  categories = Object.values(TodoCategory);

  filteredTodos = computed(() => {
    const segment = this.currentSegment();
    const search = this.searchTerm();
    const priority = this.selectedPriority();
    const category = this.selectedCategory();
    const todos = this.todoService.todos();

    return todos.filter((todo) => {
      if (segment !== "all" && todo.completed !== (segment === "completed")) {
        return false;
      }

      if (priority && todo.priority !== priority) {
        return false;
      }

      if (category && todo.category !== category) {
        return false;
      }

      if (search) {
        const searchLower = search.toLowerCase();
        const matchesTitle = todo.title.toLowerCase().includes(searchLower);
        const matchesDescription = todo.description
          ?.toLowerCase()
          .includes(searchLower);
        if (!matchesTitle && !matchesDescription) {
          return false;
        }
      }

      return true;
    });
  });

  stats = this.todoService.stats;
  loading = this.todoService.loading;

  constructor(
    public todoService: TodoService,
    private router: Router,
    private alertController: AlertController
  ) {
    addIcons({
      add,
      filterOutline,
      statsChartOutline,
      closeOutline,
      checkmarkOutline,
    });
  }

  onSegmentChange(event: any): void {
    this.currentSegment.set(event.detail.value);
  }

  onSearchChange(event: any): void {
    this.searchTerm.set(event.detail.value || "");
  }

  async onRefresh(event: any): Promise<void> {
    await this.todoService.loadTodos();
    event.target.complete();
  }

  async onToggleTodo(id: string): Promise<void> {
    await this.todoService.toggleTodo(id);
  }

  async onDeleteTodo(id: string): Promise<void> {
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
            await this.todoService.deleteTodo(id);
          },
        },
      ],
    });

    await alert.present();
  }

  onEditTodo(id: string): void {
    this.router.navigate(["/todos", id]);
  }

  async openAddModal(): Promise<void> {
    const alert = await this.alertController.create({
      header: "Nueva Tarea",
      inputs: [
        {
          name: "title",
          type: "text",
          placeholder: "Título de la tarea",
        },
        {
          name: "description",
          type: "textarea",
          placeholder: "Descripción (opcional)",
        },
      ],
      buttons: [
        {
          text: "Cancelar",
          role: "cancel",
        },
        {
          text: "Crear",
          handler: async (data) => {
            if (!data.title || !data.title.trim()) {
              const errorAlert = await this.alertController.create({
                header: "Error",
                message: "El título es requerido",
                buttons: ["OK"],
              });
              await errorAlert.present();
              return false;
            }

            try {
              console.log("Intentando crear tarea:", data);
              await this.todoService.createTodo({
                title: data.title,
                description: data.description || undefined,
                priority: TodoPriority.MEDIUM,
                category: TodoCategory.PERSONAL,
              });
              console.log("Tarea creada exitosamente");
              return true;
            } catch (error) {
              console.error("Error al crear tarea:", error);
              const errorAlert = await this.alertController.create({
                header: "Error",
                message:
                  "No se pudo crear la tarea. Verifica tu conexión y los permisos de Firebase.",
                buttons: ["OK"],
              });
              await errorAlert.present();
              return false;
            }
          },
        },
      ],
    });

    await alert.present();
  }

  toggleFilters(): void {
    this.showFilters.update((v) => !v);
  }

  clearFilters(): void {
    this.selectedPriority.set(undefined);
    this.selectedCategory.set(undefined);
    this.searchTerm.set("");
  }

  trackByTodoId(index: number, todo: any): string {
    return todo.id;
  }
}
