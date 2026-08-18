import { addDays, format } from 'date-fns'

export const DEFAULT_TEMPLATE = [
  { id: 't1', title: '근로계약서 발송 및 서명', dueOffset: -14, ownerTag: 'HR' },
  { id: 't2', title: '필수 제출 서류 안내', dueOffset: -10, ownerTag: 'HR' },
  { id: 't3', title: '제출 서류 전달', dueOffset: -7, ownerTag: 'SELF' },
  { id: 't4', title: '노트북·모니터 등 장비 신청', dueOffset: -7, ownerTag: 'IT' },
  { id: 't5', title: '좌석 배정 및 사무공간 준비', dueOffset: -3, ownerTag: 'MANAGER' },
  { id: 't6', title: '환영 메일 발송 (첫날 안내)', dueOffset: -2, ownerTag: 'HR' },
  { id: 't7', title: '사내 계정 발급 (메일·메신저·그룹웨어)', dueOffset: 0, ownerTag: 'IT' },
  { id: 't8', title: '출입카드 수령', dueOffset: 0, ownerTag: 'SELF' },
  { id: 't9', title: '팀 소개 및 인사', dueOffset: 0, ownerTag: 'MANAGER' },
  { id: 't10', title: '사내 규정·복리후생 오리엔테이션', dueOffset: 0, ownerTag: 'HR' },
  { id: 't11', title: '업무 시스템 권한 부여', dueOffset: 2, ownerTag: 'IT' },
  { id: 't12', title: '보안·준법 필수교육 이수', dueOffset: 3, ownerTag: 'SELF' },
  { id: 't13', title: '담당 업무 범위 설명', dueOffset: 3, ownerTag: 'MANAGER' },
  { id: 't14', title: '첫 1:1 미팅', dueOffset: 5, ownerTag: 'MANAGER' },
  { id: 't15', title: '4대보험·급여계좌 등록 확인', dueOffset: 5, ownerTag: 'HR' },
  { id: 't16', title: '직무 심화 교육 이수', dueOffset: 14, ownerTag: 'SELF' },
  { id: 't17', title: '유관부서 소개 미팅', dueOffset: 20, ownerTag: 'MANAGER' },
  { id: 't18', title: '30일 적응 점검 면담', dueOffset: 30, ownerTag: 'HR' },
  { id: 't19', title: '90일 목표 설정 및 합의', dueOffset: 45, ownerTag: 'MANAGER' },
  { id: 't20', title: '수습 평가 면담', dueOffset: 85, ownerTag: 'HR' },
  { id: 't21', title: '온보딩 만족도 설문 응답', dueOffset: 90, ownerTag: 'SELF' },
]

// 입사일 -5일: 'WEEK1' 단계이면서 지연 항목도 함께 보이도록 일부만 완료 처리
const SEED_COMPLETED_IDS = [
  't1', 't2', 't3', 't4', 't5', 't6', 't7', 't8', 't9', 't10', 't11',
]

export function createSeedOnboardee() {
  const startDate = format(addDays(new Date(), -5), 'yyyy-MM-dd')

  const items = DEFAULT_TEMPLATE.map((t) => {
    const completed = SEED_COMPLETED_IDS.includes(t.id)
    return {
      id: t.id,
      title: t.title,
      dueOffset: t.dueOffset,
      ownerTag: t.ownerTag,
      completed,
      completedAt: completed ? startDate : null,
      checkedBy: completed ? 'ADMIN' : null,
      memo: '',
    }
  })

  return {
    id: 'demo-1',
    code: 'ONB-7X4K',
    name: '김온보',
    dept: '프로덕트팀',
    role: '프론트엔드 엔지니어',
    startDate,
    items,
  }
}
