import React from 'react';
import { Card, Tag } from 'antd';
import { DragDropContext, Droppable, Draggable, DropResult } from 'react-beautiful-dnd';
import dayjs from 'dayjs';
import { Task, TaskStatus } from '../type';

interface KanbanBoardProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}

export default function KanbanBoard({ tasks, setTasks }: KanbanBoardProps) {
  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const { source, destination, draggableId } = result;
    
    if (source.droppableId !== destination.droppableId) {
      setTasks(tasks.map(t => {
        if (t.id === draggableId) {
          return { ...t, status: destination.droppableId as TaskStatus };
        }
        return t;
      }));
    }
  };

  const columns = {
    todo: { name: 'Cần làm', items: tasks.filter(t => t.status === 'todo') },
    inProgress: { name: 'Đang làm', items: tasks.filter(t => t.status === 'inProgress') },
    done: { name: 'Hoàn thành', items: tasks.filter(t => t.status === 'done') }
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div style={{ display: 'flex', gap: '16px' }}>
        {Object.entries(columns).map(([columnId, column]) => (
          <div key={columnId} style={{ flex: 1, background: '#f0f2f5', padding: '16px', borderRadius: '8px' }}>
            <h3>{column.name}</h3>
            <Droppable droppableId={columnId}>
              {(provided) => (
                <div {...provided.droppableProps} ref={provided.innerRef} style={{ minHeight: '500px' }}>
                  {column.items.map((item, index) => (
                    <Draggable key={item.id} draggableId={item.id} index={index}>
                      {(provided) => (
                        <Card
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          style={{ marginBottom: '8px', ...provided.draggableProps.style }}
                        >
                          <h4 style={{ margin: '0 0 8px 0' }}>{item.name}</h4>
                          <Tag color={item.priority === 'Cao' ? 'red' : item.priority === 'Trung bình' ? 'orange' : 'green'}>
                            {item.priority}
                          </Tag>
                          <div style={{ marginTop: '8px', fontSize: '12px', color: '#888' }}>
                            Deadline: {dayjs(item.deadline).format('DD/MM/YYYY HH:mm')}
                          </div>
                        </Card>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </div>
        ))}
      </div>
    </DragDropContext>
  );
}