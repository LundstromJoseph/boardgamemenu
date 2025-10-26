import { loadFromBgg } from '$lib/bgg/api'
import { validUserId } from '$lib/fn/validation'
import { createBoardgameState } from '$lib/state/boardgames.svelte'
import { createLoadingState, type LoadingState } from '$lib/state/loading.svelte'
import { error } from '@sveltejs/kit'

export const ssr = false

const loadBoardgames = async (userId: string, loadingState: LoadingState) => {
	if (!validUserId(userId)) {
		error(500, 'Cannot load boardgames')
	}
	return createBoardgameState(userId, () => loadFromBgg(userId, loadingState))
}

export const load = async ({ params }) => {
	const userId = params.slug
	const loadingState = createLoadingState()
	if (!validUserId(userId)) {
		error(404, 'User cannot be found')
	}
	return {
		userId,
		boardgameState: loadBoardgames(userId, loadingState),
		loadingState
	}
}
