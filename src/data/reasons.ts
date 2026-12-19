import type { LucideIcon } from 'lucide-react'
import {
  BookOpenCheck, GraduationCap, Target, ClipboardList, Sparkles, MessageCircleQuestion,
  Users, FolderKanban, Award, Compass, BellRing, HeartHandshake,
} from 'lucide-react'

/** "12 Reasons To Join Deep Institute" from the existing About Us page, lightly edited for grammar. */
export const reasons: { title: string; text: string; icon: LucideIcon }[] = [
  { icon: BookOpenCheck, title: 'Latest CBSE curriculum', text: 'Teaching follows the latest CBSE curriculum.' },
  { icon: GraduationCap, title: 'Experienced faculty', text: 'Classes taught by experienced and expert faculty.' },
  { icon: Target, title: 'Knowledge-based teaching', text: 'A knowledge-based and result-oriented teaching approach.' },
  { icon: ClipboardList, title: 'Tests & study material', text: 'Online and offline tests, along with study materials.' },
  { icon: Sparkles, title: 'Quality of teaching', text: 'A consistent focus on high-quality teaching skills.' },
  { icon: MessageCircleQuestion, title: 'One-to-one doubt clearing', text: 'Individual sessions to resolve each student’s doubts.' },
  { icon: Users, title: 'Small batches', text: 'Small batch sizes so every student receives attention.' },
  { icon: FolderKanban, title: 'Project-work support', text: 'Guidance and help with students’ project work.' },
  { icon: Award, title: 'Merit scholarships', text: 'Scholarships for meritorious students.' },
  { icon: Compass, title: 'Supplementary preparation', text: 'Supplementary courses such as NTSE, Olympiad, IIT-JEE and NEET Foundation.' },
  { icon: BellRing, title: 'Exam & CBSE updates', text: 'Updates on important exams and dates, board guidelines and CBSE circulars.' },
  { icon: HeartHandshake, title: 'Regular parent feedback', text: 'Regular feedback to parents and guardians on progress.' },
]
