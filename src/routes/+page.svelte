<script lang="ts">
	import RoundButton from '$lib/components/RoundButton.svelte'
	import BigHeader from '$lib/components/typography/BigHeader.svelte'
	import ButtonText from '$lib/components/typography/ButtonText.svelte'
	import Header from '$lib/components/typography/Header.svelte'
	import Text from '$lib/components/typography/Text.svelte'
	import { COLORS } from '$lib/theme/colors'
	import { onMount } from 'svelte'
	import { fade } from 'svelte/transition'
	import { _handleSubmit } from './+page'
	import type { Boardgame } from '$lib/types'

	let mounted = $state(false)

	let { data } = $props()

	const duration = 1500
	const delay = 600

	let username = $state('')

	onMount(() => {
		mounted = true
	})

	let errorMessage: string = $state('')

	const submit = (event: Event & { currentTarget: EventTarget & HTMLFormElement }) => {
		_handleSubmit(event).catch((e) => {
			errorMessage = e.body.message
		})
	}

	const getImage = (boardgames: Boardgame[], index: number) => {
		return [
			boardgames[Math.floor(boardgames.length / 6) * 2].image,
			boardgames[Math.floor(boardgames.length / 6) * 3].image,
			boardgames[Math.floor(boardgames.length / 6) * 4].image,
			boardgames[Math.floor(boardgames.length / 6) * 5].image
		][index]
	}
</script>

{#snippet boardgamePreview(src: string)}
	<img alt="boardgame preview" class="w-14 h-14 object-cover rounded-md" {src} />
{/snippet}

{#if data.loadedCollections.length}
	<section>
		<ul class="flex flex-col gap-4">
			{#each data.loadedCollections as collection}
				<li class="text-white">
					<a href={`/list/${collection?.userId}`} class="p-2 grid gap-2 grid-cols-[auto_1fr]">
						<figure class="grid grid-cols-2 grid-rows-2 gap-2">
							{@render boardgamePreview(getImage(collection.boardgames, 0))}
							{@render boardgamePreview(getImage(collection.boardgames, 1))}
							{@render boardgamePreview(getImage(collection.boardgames, 2))}
							{@render boardgamePreview(getImage(collection.boardgames, 3))}
						</figure>
						<div class="flex flex-col justify-center">
							<ButtonText align="left">{collection?.userId}</ButtonText>
							<Text align="left">{collection?.boardgames.length} games</Text>
						</div>
					</a>
				</li>
			{/each}
		</ul>
	</section>
{:else if mounted}
	<form onsubmit={submit} class="flex justify-center" out:fade={{ duration: 500 }}>
		<div class="container">
			<div in:fade={{ delay: delay * 0, duration: duration + delay * 3 }}>
				<BigHeader>Hello</BigHeader>
			</div>
			<div in:fade={{ delay: delay * 1, duration: duration + delay * 2 }}>
				<Header>Enter your boardgamegeek.com username to download your collection.</Header>
			</div>
			<div in:fade={{ delay: delay * 2, duration: duration + delay * 1 }}>
				<input bind:value={username} class="input" id="username" />
			</div>
			{#if errorMessage}
				<div>
					<Text color={COLORS.ERROR}>{errorMessage}</Text>
				</div>
			{/if}
			<div in:fade={{ delay: delay * 3, duration: duration + delay * 0 }}>
				<div class="button-wrapper">
					<RoundButton label="submit-username" type="submit"><i class="fa-solid fa-arrow-right fa-xl"></i></RoundButton>
				</div>
			</div>
		</div>
	</form>
{/if}

<style>
	.container {
		width: 100%;
		max-width: 400px;
		display: flex;
		justify-content: center;
		align-items: center;
		gap: 24px;
		flex-direction: column;
	}

	.button-wrapper {
		width: 76px;
		height: 76px;
	}

	.input {
		border: 0;
		border-radius: 12px;
		padding: 24px;
		background-color: #444;
		outline: none;
		color-scheme: dark;
		font-size: x-large;
	}

	.input:active {
		appearance: none;
		border: 0;
		outline: none;
	}

	.input::before {
		content: 'BGG username';
		display: inline;
		position: absolute;
		width: 100px;
		height: 100px;
		top: 0;
		right: 0;
	}
</style>
