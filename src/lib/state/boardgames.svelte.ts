import { browser } from '$app/environment'
import { filterState } from '$lib/fn/filter'
import { complexityState } from '$lib/state/complexity.svelte'
import { gameLengthState } from '$lib/state/gameLength.svelte'
import { playerCountState } from '$lib/state/playerCount.svelte'
import type { Boardgame } from '$lib/types'

const OLD_BOARDGAMES_KEY = 'boardgame_menu_store'
const BOARDGAMES_KEY_PREFIX = 'bgm_collection_'

type StoredBgmCollection = {
	userId: string
	boardgames: Boardgame[]
}

const getStoredCollection = (userId: string): StoredBgmCollection | undefined => {
	if (browser) {
		const stored = localStorage.getItem(boardgameStoreKey(userId))
		if (stored) {
			return JSON.parse(stored)
		}
	}
	return undefined
}

const storeCollection = (collection: StoredBgmCollection) => {
	if (browser) {
		localStorage.setItem(boardgameStoreKey(collection.userId), JSON.stringify(collection))
	}
}

const boardgameStoreKey = (userId: string) => `${BOARDGAMES_KEY_PREFIX}${userId}`

export type BoardgameState = ReturnType<typeof createBoardgameState>

export const createBoardgameState = (userId: string, loadCollection: () => Promise<{ boardgames: Boardgame[] }>) => {
	let boardgames = $state<Boardgame[]>([])

	const saved = getStoredCollection(userId)

	if (saved) {
		boardgames = saved.boardgames
	} else {
		loadCollection().then(({ boardgames }) => {
			boardgames = boardgames
			storeCollection({ userId, boardgames })
		})
	}

	const complexity = complexityState()
	const gameLength = gameLengthState()
	const playerCount = playerCountState()

	const filteredBoardgames = $derived(
		filterState({
			complexity: complexity.get(),
			gameLength: gameLength.get(),
			playerCount: playerCount.get(),
			boardgames
		})
	)

	return {
		load: (newBoardgames: Boardgame[], newUserId: string) => {
			boardgames = newBoardgames
			userId = newUserId
			storeCollection({ userId, boardgames })
		},
		clear: () => {
			boardgames = []
			storeCollection({ userId, boardgames: [] })
		},
		getBoardgames: (filtered = false) => (filtered ? filteredBoardgames : boardgames),
		getUserId: () => userId,
		filters: {
			complexity,
			gameLength,
			playerCount
		}
	}
}

export const getAllLoadedCollections = () => {
	if (browser) {
		migrateBoardgameMenuStore()
		return Object.keys(localStorage)
			.filter((key: string) => key.startsWith(BOARDGAMES_KEY_PREFIX))
			.map((key: string) => key.replace(BOARDGAMES_KEY_PREFIX, ''))
			.map((userId: string) => getStoredCollection(userId))
			.filter((collection) => collection !== undefined)
	}
	return []
}

const migrateBoardgameMenuStore = () => {
	if (browser) {
		const oldStore = getStoredCollection(OLD_BOARDGAMES_KEY)
		if (oldStore) {
			storeCollection(oldStore)
			localStorage.removeItem(OLD_BOARDGAMES_KEY)
		}
	}
}
