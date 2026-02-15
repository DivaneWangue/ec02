export interface Workshop {
  id: string;
  title: string;
  shortTitle?: string; // e.g. "Introduction à React" for detail page
  description: string;
  instructor: string;
  date: string;
  time?: string; // Heure, e.g. "14:00"
  durationMinutes: number;
  category: string;
  enrolledCount: number;
  capacity: number;
  tags: string[];
  headerColor: string;
  isEnrolled: boolean;
  status: 'upcoming' | 'open';
}
