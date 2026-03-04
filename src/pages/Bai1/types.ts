export interface StatusMessage {
  type: 'success' | 'error' | 'warning' | 'info';
  text: string;
}