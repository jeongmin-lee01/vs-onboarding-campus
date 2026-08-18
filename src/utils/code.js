// 혼동 문자(O, 0, I, 1) 제외한 영숫자
const CODE_CHARS = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'

function randomSegment(length = 4) {
  let out = ''
  for (let i = 0; i < length; i += 1) {
    out += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)]
  }
  return out
}

export function generateAccessCode(existingCodes = []) {
  let code
  do {
    code = `ONB-${randomSegment(4)}`
  } while (existingCodes.includes(code))
  return code
}
