import { browser } from '$app/environment'
import { goto } from '$app/navigation'
import { getAllLoadedCollections } from '$lib/state/boardgames.svelte'
import { error } from '@sveltejs/kit'
import { validUserId } from '../lib/fn/validation'

export const _handleSubmit = async (event: Event & { currentTarget: EventTarget & HTMLFormElement }) => {
	event.preventDefault()
	event.stopPropagation()
	const value = event.currentTarget.username.value
	if (!validUserId(value)) {
		error(400, 'The username must start with a letter, and may contain only letters, numbers and underscores.')
	}
	await goto(`/list/${value}`)
}

export const load = () => {
	if (browser) {
		return { loadedCollections: getAllLoadedCollections() }
	}
	return { loadedCollections: [] }
}
