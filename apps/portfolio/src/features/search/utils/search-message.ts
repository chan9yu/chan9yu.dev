const HANGUL_START = 0xac00;
const HANGUL_END = 0xd7a3;
const FINAL_CONSONANT_COUNT = 28;
const FINAL_RIEUL = 8;

export function getEmptySearchTitle(word: string) {
	const lastCode = word.charCodeAt(word.length - 1);
	const isHangul = lastCode >= HANGUL_START && lastCode <= HANGUL_END;
	const finalConsonant = (lastCode - HANGUL_START) % FINAL_CONSONANT_COUNT;
	const shouldUseLongParticle = isHangul && finalConsonant !== 0 && finalConsonant !== FINAL_RIEUL;

	return `${word}${shouldUseLongParticle ? "으로" : "로"} 찾은 것이 없습니다`;
}
