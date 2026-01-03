import { Injectable } from "@angular/core";
import {
  addDoc,
  collection,
  deleteDoc,
  deleteField,
  doc,
  Firestore,
  onSnapshot,
  Timestamp,
  updateDoc,
} from "@angular/fire/firestore";
import { CreateTodoDto, Todo, UpdateTodoDto } from "@models/todo.model";
import { Observable } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class FirebaseService {
  constructor(private firestore: Firestore) {}

  getTodos(): Observable<Todo[]> {
    return new Observable<Todo[]>((observer) => {
      const todosCollection = collection(this.firestore, "todos");

      const unsubscribe = onSnapshot(
        todosCollection,
        (snapshot) => {
          const todos: Todo[] = snapshot.docs.map((doc) => {
            const data = doc.data();
            return {
              id: doc.id,
              title: data["title"],
              description: data["description"],
              completed: data["completed"],
              priority: data["priority"],
              category: data["category"],
              dueDate: data["dueDate"]?.toDate
                ? data["dueDate"].toDate()
                : undefined,
              createdAt: data["createdAt"]?.toDate
                ? data["createdAt"].toDate()
                : new Date(),
              updatedAt: data["updatedAt"]?.toDate
                ? data["updatedAt"].toDate()
                : new Date(),
            } as Todo;
          });
          observer.next(todos);
        },
        (error) => {
          observer.error(error);
        }
      );

      return () => unsubscribe();
    });
  }

  async createTodo(todoData: CreateTodoDto): Promise<string> {
    const todosCollection = collection(this.firestore, "todos");
    const newTodo = {
      ...todoData,
      completed: false,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };

    const docRef = await addDoc(todosCollection, newTodo);
    return docRef.id;
  }

  async updateTodo(id: string, updates: UpdateTodoDto): Promise<void> {
    const todoDoc = doc(this.firestore, "todos", id);

    // Limpiar valores undefined y reemplazarlos con deleteField()
    const updateData: any = {
      updatedAt: Timestamp.now(),
    };

    // Agregar solo los campos que no son undefined
    if (updates.title !== undefined) updateData.title = updates.title;
    if (updates.description !== undefined)
      updateData.description = updates.description;
    if (updates.completed !== undefined)
      updateData.completed = updates.completed;
    if (updates.priority !== undefined) updateData.priority = updates.priority;
    if (updates.category !== undefined) updateData.category = updates.category;

    // Si dueDate es undefined, eliminarlo del documento; si tiene valor, agregarlo
    if (updates.dueDate === undefined) {
      updateData.dueDate = deleteField();
    } else if (updates.dueDate !== null) {
      updateData.dueDate = Timestamp.fromDate(new Date(updates.dueDate));
    }

    await updateDoc(todoDoc, updateData);
  }

  async deleteTodo(id: string): Promise<void> {
    const todoDoc = doc(this.firestore, "todos", id);
    await deleteDoc(todoDoc);
  }

  async toggleTodo(id: string, completed: boolean): Promise<void> {
    const todoDoc = doc(this.firestore, "todos", id);
    await updateDoc(todoDoc, {
      completed,
      updatedAt: Timestamp.now(),
    });
  }
}
