<script lang="ts">
	interface Props {
		children?: import('svelte').Snippet
		align?: 'left' | 'center' | 'right'
	}
	let { children, align = 'center' }: Props = $props()
</script>

<h3
	class="font-light uppercase text-sm m-2 font-['Segoe_UI',Tahoma,Geneva,Verdana,sans-serif]"
	class:text-left={align === 'left'}
	class:text-center={align === 'center'}
	class:text-right={align === 'right'}>
	{@render children?.()}
</h3>
