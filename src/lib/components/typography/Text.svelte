<script lang="ts">
	import { COLORS } from '../../theme/colors'

	interface Props {
		color?: string
		children?: import('svelte').Snippet
		align?: 'left' | 'center' | 'right'
	}

	let { color = COLORS.TEXT_COLOR, children, align = 'center' }: Props = $props()
</script>

<p
	class="font-light text-sm m-2 font-['Segoe_UI',Tahoma,Geneva,Verdana,sans-serif]"
	class:text-left={align === 'left'}
	class:text-center={align === 'center'}
	class:text-right={align === 'right'}
	style="color: {color}">
	{@render children?.()}
</p>
