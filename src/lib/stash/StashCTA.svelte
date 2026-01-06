<script>
	import { onMount } from 'svelte';
	import { isVerified } from '$lib/stores/verification';
	import MiniChip from '$lib/stash/miniChip.svelte';
	import DownloadButton from '$lib/stash/downloadButton.svelte';

	//let { onWaitlist } = $props();

	//let isVerified = $state(false);

	// onMount(() => {
	// 	isVerified = !!localStorage.getItem('verified');
	// });
</script>

<div class="cta-section">
	<MiniChip />
	<h1>Always free. Forever.</h1>
	<h3 class="light">No credit card. No account. No catch</h3>

	{#if !$isVerified}
		<DownloadButton
			showVersion={false}
			lightMode={false}
			label="Download for macOS"
		/>
	{:else}
		<div class="flex-horiz gap-sm">
			<DownloadButton
				url="https://github.com/jnyberg94/stash-app/releases/download/v1.3.0/Stash_1.1.0_aarch64.dmg"
				showVersion={false}
				lightMode={false}
				label="Download for Apple Silicon"
			/>
			<DownloadButton
				url="https://github.com/jnyberg94/stash-app/releases/download/v1.3.0/Stash_1.1.0_x64.dmg"
				showVersion={false}
				lightMode={true}
				label="Download for Apple Intel"
			/>
		</div>
	{/if}
</div>

<style>
	.cta-section {
		margin: 18vh 0px;
		width: 100%;
		height: auto;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--sm);
	}
</style>
