"use client";

import { useEffect, useState } from "react";

import { fetchPostViewsOrNull, incrementPostViews } from "../api/kv-client";

const SESSION_KEY_PREFIX = "views:incremented:";

function sessionKey(slug: string) {
	return `${SESSION_KEY_PREFIX}${slug}`;
}

function hasIncrementedThisSession(slug: string) {
	try {
		return sessionStorage.getItem(sessionKey(slug)) === "1";
	} catch (error) {
		console.warn(`[views] ${slug} 조회 기록을 읽지 못했습니다`, error);
		return false;
	}
}

function markIncrementedThisSession(slug: string) {
	try {
		sessionStorage.setItem(sessionKey(slug), "1");
	} catch (error) {
		console.warn(`[views] ${slug} 조회 기록을 저장하지 못했습니다`, error);
	}
}

type UseViewsState = { status: "loading" } | { status: "failed" } | { status: "loaded"; views: number };

const INITIAL_STATE: UseViewsState = { status: "loading" };

export function useViews(slug: string) {
	const [state, setState] = useState<UseViewsState>(INITIAL_STATE);

	useEffect(() => {
		let isCancelled = false;

		const loadViews = async () => {
			if (!hasIncrementedThisSession(slug)) {
				markIncrementedThisSession(slug);
				await incrementPostViews(slug);
			}

			const value = await fetchPostViewsOrNull(slug);
			if (isCancelled) return;

			setState(value === null ? { status: "failed" } : { status: "loaded", views: value });
		};

		void loadViews();

		return () => {
			isCancelled = true;
		};
	}, [slug]);

	return state;
}
