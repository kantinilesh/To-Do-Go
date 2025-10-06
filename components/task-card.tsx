'use client';

import { Task } from '@/lib/api';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { MoveVertical as MoreVertical, Trash2, ArrowRight, ArrowLeft, CircleCheck as CheckCircle2 } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  onUpdate: (id: string, updates: Partial<Task>) => void;
  onDelete: (id: string) => void;
}

export function TaskCard({ task, onUpdate, onDelete }: TaskCardProps) {
  const priorityColors = {
    low: 'bg-slate-100 text-slate-700 border-slate-200',
    medium: 'bg-amber-100 text-amber-700 border-amber-200',
    high: 'bg-red-100 text-red-700 border-red-200',
  };

  const moveTask = (newStatus: Task['status']) => {
    onUpdate(task.id, { status: newStatus });
  };

  return (
    <Card className="p-4 hover:shadow-md transition-all duration-200 border-slate-200">
      <div className="flex items-start justify-between mb-3">
        <Badge className={priorityColors[task.priority]} variant="outline">
          {task.priority}
        </Badge>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {task.status === 'todo' && (
              <DropdownMenuItem onClick={() => moveTask('in_progress')}>
                <ArrowRight className="w-4 h-4 mr-2" />
                Move to In Progress
              </DropdownMenuItem>
            )}
            {task.status === 'in_progress' && (
              <>
                <DropdownMenuItem onClick={() => moveTask('todo')}>
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Move to To Do
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => moveTask('done')}>
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Move to Done
                </DropdownMenuItem>
              </>
            )}
            {task.status === 'done' && (
              <DropdownMenuItem onClick={() => moveTask('in_progress')}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Move to In Progress
              </DropdownMenuItem>
            )}
            <DropdownMenuItem
              onClick={() => onDelete(task.id)}
              className="text-red-600"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2">
        {task.title}
      </h3>

      {task.description && (
        <p className="text-sm text-slate-600 mb-3 line-clamp-2">
          {task.description}
        </p>
      )}

      <div className="text-xs text-slate-400">
        {new Date(task.created_at).toLocaleDateString()}
      </div>
    </Card>
  );
}
