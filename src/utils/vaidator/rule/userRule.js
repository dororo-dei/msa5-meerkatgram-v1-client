
/**
 * 이메일 유효성 체크
 * @param {string} val 검증할 문자열
 * @returns {string} 통과시 빈문자열(''), 실패시 에러 메시지
 */
export const email = val => {
  const regex = /^(?=.{1,100}$)[0-9a-zA-Z](?!.*?[\-_.]{2})[a-zA-Z0-9\-_.]{2,63}@[0-9a-zA-Z](?!.*?[\-_.]{2})[a-zA-Z0-9\-_.]{2,63}\.[a-zA-Z]{2,10}$/;

  // 값 존재 여부 체크
  if(!val) {
    return '이메일은 필수입니다.';
  }

  // 값의 양식이 맞는지 체크 (유효성 체크)
  if(!regex.test(val)) {
    return '이메일 형식으로 입력해 주세요.';
  }

  return '';
}

/**
 * 비밀번호 유효성 체크
 * @param {string} val 검증할 문자열
 * @returns {string} 통과시 빈문자열(''), 실패시 에러메세지
 */
export const password = (val) => {
  const regex = /^[0-9a-zA-Z!@#$%^&*()_]{8,20}$/;

  if(!val) {
    return '비밀번호는 필수입니다.';
  }

  if(!regex.test(val)) {
    return '비밀번호는 8~20자의 영문 대소문자, 숫자, 특수문자(!@#$%^&*()_)로 입력해 주세요.';
  }

  return '';
}
