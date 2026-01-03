import { Injectable } from "@angular/core";
import { ToastController } from "@ionic/angular/standalone";

@Injectable({
  providedIn: "root",
})
export class ErrorHandlerService {
  constructor(private toastController: ToastController) {}

  async handleFirebaseError(error: any, operation: string): Promise<void> {
    console.error(`Error en ${operation}:`, error);

    let message = "Ha ocurrido un error. Por favor, intenta de nuevo.";

    // Mensajes específicos para errores comunes de Firebase
    if (error.code) {
      switch (error.code) {
        case "permission-denied":
          message = "No tienes permisos para realizar esta acción.";
          break;
        case "unavailable":
          message = "No hay conexión a internet. Verifica tu conexión.";
          break;
        case "not-found":
          message = "El elemento solicitado no existe.";
          break;
        case "already-exists":
          message = "Este elemento ya existe.";
          break;
        case "resource-exhausted":
          message =
            "Se ha excedido el límite de operaciones. Intenta más tarde.";
          break;
        case "unauthenticated":
          message = "Debes iniciar sesión para continuar.";
          break;
        default:
          message = `Error: ${error.message || "Operación fallida"}`;
      }
    }

    await this.showToast(message, "danger");
  }

  async showSuccess(message: string): Promise<void> {
    await this.showToast(message, "success");
  }

  async showWarning(message: string): Promise<void> {
    await this.showToast(message, "warning");
  }

  private async showToast(
    message: string,
    color: "success" | "danger" | "warning" = "danger"
  ): Promise<void> {
    const toast = await this.toastController.create({
      message,
      duration: 3000,
      position: "bottom",
      color,
      buttons: [
        {
          text: "Cerrar",
          role: "cancel",
        },
      ],
    });

    await toast.present();
  }
}
