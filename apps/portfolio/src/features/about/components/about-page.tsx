import { cn } from "@dev-blog/ui";
import { ArrowUpRight, Code, Link, Mail } from "lucide-react";
import { Fragment } from "react";

import { DocFrame } from "../../../shared/components/doc/doc-frame";
import { DocSection } from "../../../shared/components/doc/doc-section";
import { PageHeader } from "../../../shared/components/doc/page-header";
import { Property } from "../../../shared/components/doc/property";
import { PropertyList } from "../../../shared/components/doc/property-list";
import { Tag } from "../../../shared/components/doc/tag";
import { profile } from "../../../shared/lib/profile";
import { about } from "../content/about";
import { MilestoneList } from "./milestone-list";

export function AboutPage() {
	return (
		<DocFrame measure="narrow">
			<PageHeader
				icon="about"
				title={profile.name}
				summary={
					<blockquote className="border-l-3 border-text-primary py-0.5 pl-4.5 text-body-md text-text-primary">
						<about.WorkingStyle components={{ p: Fragment }} />
					</blockquote>
				}
			>
				<p className="pt-1.5 text-body-md text-text-secondary">{profile.role}</p>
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
							className={cn(
								"inline-flex items-center gap-1.5 rounded-6",
								"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
							)}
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
