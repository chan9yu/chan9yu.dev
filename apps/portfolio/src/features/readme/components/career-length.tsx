import { formatCareerLength } from "../../../shared/lib/career";
import { profile } from "../../../shared/lib/profile";

export function CareerLength() {
	return formatCareerLength(profile.joined, new Date());
}
