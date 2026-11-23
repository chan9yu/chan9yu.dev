import * as z from "zod/mini";

export interface YearMonth {
	year: number;
	month: number;
}

export const yearMonthSchema = z.pipe(
	z.string().check(z.regex(/^\d{4}-(0[1-9]|1[0-2])$/, "YYYY-MM 모양이어야 한다")),
	z.transform((value): YearMonth => ({ year: Number(value.slice(0, 4)), month: Number(value.slice(5)) }))
);

export function formatCareerLength(start: YearMonth, today: Date) {
	const totalMonths = (today.getFullYear() - start.year) * 12 + today.getMonth() + 1 - start.month;
	const years = Math.floor(totalMonths / 12);
	const months = totalMonths % 12;

	return months === 0 ? `${years}년` : `${years}년 ${months}개월`;
}
