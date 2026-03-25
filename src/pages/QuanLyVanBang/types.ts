export interface DiplomaBook {
  id: string;
  year: number;
  lastEntryNumber: number; // Lưu số vào sổ cuối cùng để tự động tăng
}

export interface GraduationDecision {
  id: string;
  decisionNumber: string; // Số Quyết định
  date: string; // Ngày ban hành (YYYY-MM-DD)
  summary: string; // Trích yếu
  bookId: string; // Thuộc sổ văn bằng nào
  searchCount: number; // Thống kê lượt tra cứu
}

export type FieldType = 'String' | 'Number' | 'Date';

export interface CustomField {
  id: string;
  name: string;
  type: FieldType;
}

export interface Diploma {
  id: string;
  decisionId: string; // Thuộc quyết định nào (từ đó suy ra Sổ)
  entryNumber: number; // Số vào sổ (Tự động tăng, không sửa)
  diplomaNumber: string; // Số hiệu văn bằng
  studentId: string; // Mã sinh viên
  fullName: string; 
  dob: string; // Ngày sinh
  customData: Record<string, any>; // Lưu dữ liệu của các trường động (Key là ID của CustomField)
}