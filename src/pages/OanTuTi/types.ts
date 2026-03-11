// Các lựa chọn có thể có
export type Choice = 'Kéo' | 'Búa' | 'Bao';

// Kết quả của người chơi
export type Result = 'Thắng' | 'Thua' | 'Hòa';

// Cấu trúc dữ liệu của một ván đấu để lưu vào lịch sử
export interface MatchRecord {
  id: number;
  playerChoice: Choice;
  computerChoice: Choice;
  result: Result;
  timestamp: string;
}