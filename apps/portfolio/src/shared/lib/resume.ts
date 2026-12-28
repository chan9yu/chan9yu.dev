const resumes = import.meta.glob<string>("@contents/portfolio/profile/resume.pdf", {
	eager: true,
	import: "default",
	query: "?url&no-inline"
});

export const resumeUrl = Object.values(resumes).at(0);
