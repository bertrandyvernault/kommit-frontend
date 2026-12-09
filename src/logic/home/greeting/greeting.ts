import { home } from '@/data/home'

export function composeMemberGreeting(firstName: string): string {
  return `${home.member.title} ${firstName} ?`
}
