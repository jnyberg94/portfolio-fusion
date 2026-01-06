<script>
	import { onMount } from 'svelte';
	import { isVerified } from '$lib/stores/verification';
	import MiniChip from '$lib/stash/miniChip.svelte';
	import DownloadButton from '$lib/stash/downloadButton.svelte';
	import AppDock from '$lib/stash/AppDock.svelte';

	//let { onWaitlist } = $props();


	// onMount(() => {
	// 	$isVerified = !!localStorage.getItem('verified');
	// });
</script>

<div class="hero-section">
	<MiniChip />

	<h1 class="plus center-text hero-heading">Save instantly.<br />Find effortlessly.</h1>
	<h3 class="center-text light">
		Capture inspiration at a click. Search<br />for it with ideas, not keywords
	</h3>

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

	<AppDock />
</div>

<style>
	.hero-section {
		margin: 20vh 0;
		width: 100%;
		height: auto;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--sm);
	}

	.hero-heading {
		letter-spacing: -1px;
	}
</style>
