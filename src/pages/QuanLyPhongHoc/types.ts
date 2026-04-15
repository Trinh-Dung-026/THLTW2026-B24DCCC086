export type RoomType = 'Lý thuyết' | 'Thực hành' | 'Hội trường';
export interface Room {
    id: string,
    name: string,
    code: string,
    capacity: number,
    type: RoomType,
    manager: string,
};