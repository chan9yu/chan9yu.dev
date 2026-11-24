import { ArrowUpRight, Code, Link, Mail } from "lucide-react";
import { Fragment } from "react";

import { DocFrame } from "../../../shared/components/doc/doc-frame";
import { DocSection } from "../../../shared/components/doc/doc-section";
import { PageHeader } from "../../../shared/components/doc/page-header";
import { Property, PropertyList } from "../../../shared/components/doc/property-list";
import { Quote } from "../../../shared/components/doc/quote";
import { Tag } from "../../../shared/components/doc/tag";
import { profile } from "../../../shared/lib/profile";
import { about } from "../content/about";
import { MilestoneList } from "./milestone-list";

export default function AboutPage() {
	return (
		<DocFrame measure="narrow">
			<PageHeader
				icon="about"
				title={profile.name}
				summary={
					<Quote>
						<about.WorkingStyle components={{ p: Fragment }} />
					</Quote>
				}
			>
				<p className="text-body-md text-text-secondary pt-1.5">{profile.role}</p>
				<PropertyList>
					<Property icon={Code} name="기술">
						{profile.skills.map((skill) => (
							<Tag key={skill} tone="gray">
								{skill}
							</Tag>
						))}
					</Property>
					<Property icon={Mail} name="메일">
						{profile.email}
					</Property>
					<Property icon={Link} name="블로그">
						<a
							href={profile.blog.href}
							target="_blank"
							rel="noreferrer"
							className="rounded-6 focus-visible:outline-focus-ring inline-flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-2"
						>
							<span className="underline">{profile.blog.label}</span>
							<ArrowUpRight aria-hidden className="text-text-tertiary" size={14} nonScalingStroke />
						</a>
					</Property>
				</PropertyList>
			</PageHeader>
			{about.timeline.map((section) => (
				<DocSection key={section.title} title={section.title}>
					<MilestoneList milestones={section.items} />
				</DocSection>
			))}
		</DocFrame>
	);
}
