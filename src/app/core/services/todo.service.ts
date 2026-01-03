import { computed, Injectable, signal } from "@angular/core";
import {
  CreateTodoDto,
  Todo,
  TodoCategory,
  TodoFilter,
  TodoPriority,
  UpdateTodoDto,
} from "@models/todo.model";
import { FirebaseService } from "./firebase.service";

@Injectable({
  providedIn: "root",
})
export class TodoService {
  private todosSignal = signal<Todo[]>([]);
  private filterSignal = signal<TodoFilter>({});
  private loadingSignal = signal<boolean>(false);

  todos = this.todosSignal.asReadonly();
  filter = this.filterSignal.asReadonly();
  loading = this.loadingSignal.asReadonly();

  filteredTodos = computed(() => {
    const todos = this.todosSignal();
    const filter = this.filterSignal();

    return todos.filter((todo) => {
      if (
        filter.completed !== undefined &&
        todo.completed !== filter.completed
      ) {
        return false;
      }

      if (filter.priority && todo.priority !== filter.priority) {
        return false;
      }

      if (filter.category && todo.category !== filter.category) {
        return false;
      }

      if (filter.searchTerm) {
        const searchLower = filter.searchTerm.toLowerCase();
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

  stats = computed(() => {
    const todos = this.todosSignal();
    return {
      total: todos.length,
      completed: todos.filter((t) => t.completed).length,
      pending: todos.filter((t) => !t.completed).length,
      highPriority: todos.filter(
        (t) =>
          !t.completed &&
          (t.priority === TodoPriority.HIGH ||
            t.priority === TodoPriority.URGENT)
      ).length,
    };
  });

  constructor(private firebaseService: FirebaseService) {
    this.loadTodos();
  }

  async loadTodos(): Promise<void> {
    this.loadingSignal.set(true);
    try {
      // Suscribirse a los cambios en tiempo real de Firebase
      this.firebaseService.getTodos().subscribe({
        next: (todos: Todo[]) => {
          const parsedTodos = todos.map((todo: Todo) => ({
            ...todo,
            createdAt:
              todo.createdAt instanceof Date
                ? todo.createdAt
                : new Date(todo.createdAt),
            updatedAt:
              todo.updatedAt instanceof Date
                ? todo.updatedAt
                : new Date(todo.updatedAt),
            dueDate: todo.dueDate
              ? todo.dueDate instanceof Date
                ? todo.dueDate
                : new Date(todo.dueDate)
              : undefined,
          }));
          this.todosSignal.set(parsedTodos);
          this.loadingSignal.set(false);
        },
        error: (error: any) => {
          console.error("Error loading todos:", error);
          this.loadingSignal.set(false);
        },
      });
    } catch (error) {
      console.error("Error subscribing to todos:", error);
      this.loadingSignal.set(false);
    }
  }

  async createTodo(dto: CreateTodoDto): Promise<Todo> {
    try {
      const id = await this.firebaseService.createTodo(dto);

      // El nuevo todo se actualizará automáticamente vía la suscripción
      const newTodo: Todo = {
        id,
        title: dto.title,
        description: dto.description,
        completed: false,
        priority: dto.priority || TodoPriority.MEDIUM,
        category: dto.category || TodoCategory.PERSONAL,
        dueDate: dto.dueDate,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      return newTodo;
    } catch (error) {
      console.error("Error creating todo:", error);
      throw error;
    }
  }

  async updateTodo(id: string, dto: UpdateTodoDto): Promise<Todo | null> {
    try {
      const todo = this.todosSignal().find((t) => t.id === id);
      if (!todo) return null;

      await this.firebaseService.updateTodo(id, dto);

      // El todo actualizado se reflejará automáticamente vía la suscripción
      return {
        ...todo,
        ...dto,
        updatedAt: new Date(),
      };
    } catch (error) {
      console.error("Error updating todo:", error);
      throw error;
    }
  }

  async deleteTodo(id: string): Promise<boolean> {
    try {
      await this.firebaseService.deleteTodo(id);
      // La eliminación se reflejará automáticamente vía la suscripción
      return true;
    } catch (error) {
      console.error("Error deleting todo:", error);
      return false;
    }
  }

  async toggleTodo(id: string): Promise<Todo | null> {
    try {
      const todo = this.todosSignal().find((t) => t.id === id);
      if (!todo) return null;

      await this.firebaseService.toggleTodo(id, !todo.completed);

      // El cambio se reflejará automáticamente vía la suscripción
      return {
        ...todo,
        completed: !todo.completed,
        updatedAt: new Date(),
      };
    } catch (error) {
      console.error("Error toggling todo:", error);
      throw error;
    }
  }

  getTodoById(id: string): Todo | undefined {
    return this.todosSignal().find((t) => t.id === id);
  }

  setFilter(filter: TodoFilter): void {
    this.filterSignal.set(filter);
  }

  clearFilter(): void {
    this.filterSignal.set({});
  }
}
