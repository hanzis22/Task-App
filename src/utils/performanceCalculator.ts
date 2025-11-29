import { Task, TeamMember } from '../App';

export interface MemberPerformance {
  memberId: string;
  memberName: string;
  totalAssigned: number;
  completed: number;
  inProgress: number;
  overdue: number;
  completionRate: number;
  averageCompletionTime: number;
  currentWorkload: number;
  performanceScore: number;
}

export const calculatePerformanceMetrics = (tasks: Task[], members: TeamMember[]): MemberPerformance[] => {
  const today = new Date();

  return members.map(member => {
    const memberTasks = tasks.filter(t => t.assignedTo.includes(member.id));
    const completedTasks = memberTasks.filter(t => t.status === 'done');
    const inProgressTasks = memberTasks.filter(t => t.status === 'in-progress');
    const overdueTasks = memberTasks.filter(t => 
      new Date(t.dueDate) < today && t.status !== 'done'
    );

    const totalAssigned = memberTasks.length;
    const completionRate = totalAssigned > 0 ? (completedTasks.length / totalAssigned) * 100 : 0;

    // Calculate average completion time (days)
    const completionTimes = completedTasks.map(t => {
      const created = new Date(t.createdAt);
      const due = new Date(t.dueDate);
      return Math.ceil((due.getTime() - created.getTime()) / (1000 * 60 * 60 * 24));
    });
    const averageCompletionTime = completionTimes.length > 0 
      ? Math.round(completionTimes.reduce((a, b) => a + b, 0) / completionTimes.length)
      : 0;

    // Current workload (tasks that are not done)
    const currentWorkload = memberTasks.filter(t => t.status !== 'done').length;

    // Performance score (0-100)
    // Based on completion rate (50%), timeliness (30%), workload management (20%)
    const timelinessScore = overdueTasks.length > 0 
      ? Math.max(0, 100 - (overdueTasks.length * 10))
      : 100;
    const workloadScore = currentWorkload > 5 ? Math.max(0, 100 - (currentWorkload * 5)) : 100;
    const performanceScore = Math.round(
      (completionRate * 0.5) + (timelinessScore * 0.3) + (workloadScore * 0.2)
    );

    return {
      memberId: member.id,
      memberName: member.name,
      totalAssigned,
      completed: completedTasks.length,
      inProgress: inProgressTasks.length,
      overdue: overdueTasks.length,
      completionRate: Math.round(completionRate),
      averageCompletionTime,
      currentWorkload,
      performanceScore: Math.max(0, Math.min(100, performanceScore))
    };
  });
};

export const getMemberWorkload = (memberId: string, tasks: Task[]): { light: number; moderate: number; heavy: number } => {
  const memberTasks = tasks.filter(t => 
    t.assignedTo.includes(memberId) && t.status !== 'done'
  );

  // Light: 0-2 tasks, Moderate: 3-5 tasks, Heavy: 6+ tasks
  const count = memberTasks.length;

  return {
    light: count <= 2 ? 100 : count <= 5 ? 50 : 0,
    moderate: count > 2 && count <= 5 ? 100 : count <= 2 ? 50 : 0,
    heavy: count > 5 ? 100 : count > 2 ? 50 : 0
  };
};

export const getOverallTeamHealth = (performances: MemberPerformance[]): {
  averagePerformance: number;
  teamCompletionRate: number;
  atRiskMembers: string[];
} => {
  const averagePerformance = Math.round(
    performances.reduce((sum, p) => sum + p.performanceScore, 0) / (performances.length || 1)
  );

  const averageCompletion = Math.round(
    performances.reduce((sum, p) => sum + p.completionRate, 0) / (performances.length || 1)
  );

  const atRiskMembers = performances
    .filter(p => p.performanceScore < 50 || p.overdue > 0)
    .map(p => p.memberName);

  return {
    averagePerformance,
    teamCompletionRate: averageCompletion,
    atRiskMembers
  };
};
