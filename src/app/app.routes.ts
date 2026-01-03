import { Routes } from "@angular/router";

export const routes: Routes = [
  {
    path: "",
    redirectTo: "todos",
    pathMatch: "full",
  },
  {
    path: "todos",
    loadComponent: () =>
      import("./features/todos/pages/todo-list/todo-list.page").then(
        (m) => m.TodoListPage
      ),
  },
  {
    path: "todos/:id",
    loadComponent: () =>
      import("./features/todos/pages/todo-detail/todo-detail.page").then(
        (m) => m.TodoDetailPage
      ),
  },
];
