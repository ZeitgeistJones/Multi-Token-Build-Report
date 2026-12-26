/** Pick Plain English or Pressroom wording. Plain English is the default. */
export function pickCopy(plain: boolean, plainText: string, pressroomText: string): string {
  return plain ? plainText : pressroomText
}

export const INITIAL_GRADE_LABEL = 'Initial grade · updates on rescore'
