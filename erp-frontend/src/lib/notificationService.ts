class NotificationService {
  private listeners: (() => void)[] = []
  private unreadCount = 0

  constructor() {
    // Simuler un compte initial de notifications non lues
    this.unreadCount = 3
  }

  getUnreadCount(): number {
    return this.unreadCount
  }

  addListener(listener: () => void): void {
    this.listeners.push(listener)
  }

  removeListener(listener: () => void): void {
    const index = this.listeners.indexOf(listener)
    if (index > -1) {
      this.listeners.splice(index, 1)
    }
  }

  private notifyListeners(): void {
    this.listeners.forEach(listener => listener())
  }

  // Simuler la réception de nouvelles notifications
  simulateNewNotification(): void {
    this.unreadCount++
    this.notifyListeners()
  }

  // Simuler la lecture d'une notification
  markAsRead(): void {
    if (this.unreadCount > 0) {
      this.unreadCount--
      this.notifyListeners()
    }
  }

  // Simuler la suppression d'une notification
  removeNotification(): void {
    if (this.unreadCount > 0) {
      this.unreadCount--
      this.notifyListeners()
    }
  }
}

export const notificationService = new NotificationService()
