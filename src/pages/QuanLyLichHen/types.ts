export interface Employee {
  id: string;
  name: string;
  maxCustomers: number;
  schedule: string; // VD: "9h-17h Thứ 2-6"
}

export interface Service {
  id: string;
  name: string;
  price: number;
  duration: number; // Thời gian thực hiện (Phút)
}

export type AppointmentStatus = 'Chờ duyệt' | 'Xác nhận' | 'Hoàn thành' | 'Hủy';

export interface Appointment {
  id: string;
  customerName: string;
  phone: string;
  employeeId: string;
  serviceId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  status: AppointmentStatus;
}

export interface Review {
  id: string;
  appointmentId: string;
  employeeId: string;
  rating: number; // 1-5 sao
  comment: string;
  reply?: string; // Phản hồi của nhân viên
}