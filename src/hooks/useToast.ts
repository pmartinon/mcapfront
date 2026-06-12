import { useUiStore } from '../stores/uiStore'

export function useToast() {
  const addToast = useUiStore((s) => s.addToast)

  return {
    success: (message: string) => addToast({ type: 'success', message }),
    error:   (message: string) => addToast({ type: 'error',   message }),
    warning: (message: string) => addToast({ type: 'warning', message }),
  }
}
