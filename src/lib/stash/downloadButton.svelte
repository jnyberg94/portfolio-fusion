<script>
	import { togglePopup } from '$lib/stores/popupState';
	import { trackEvent } from '$lib/utils/ga';
	import { isVerified } from '$lib/stores/verification';
	import { onMount } from 'svelte';
	let { url, showVersion, disable = false, lightMode = false, label } = $props();

	function handleClick(url) {
		$isVerified = !!localStorage.getItem('verified');
		if (!$isVerified) {
			togglePopup();
			trackEvent('app_download', 'unverified_attempt', 'stash_app');
			return;
		}

		if (url) {
			window.open(url, '_blank', 'noopener');
			trackEvent('app_download', 'verified_download', 'stash_app');
		} else {
			// User is verified but no URL was provided - maybe show error or just toggle popup
			togglePopup();
			trackEvent('app_download', 'verified_no_url', 'stash_app');
		}
	}
</script>

<div class="button-cont">
	<button
		class="download-button"
		class:light-mode={lightMode}
		class:disabled={disable}
		disabled={disable}
		onclick={() => handleClick(url)}
	>
		{#if !disable}
			<img
				src={lightMode ? '/images/stash/apple-logo-black.svg' : '/images/stash/apple-logo.svg'}
				alt="apple logo"
				class="apple-icon"
			/>
			<h3 class="text light">{label}</h3>
		{:else}
			<h3 class="text light">You're all signed up!</h3>
		{/if}
	</button>
	{#if showVersion}
		<div class="version-cont">
			<h5 class="subtext">v1.0.0</h5>
		</div>
	{/if}
</div>

<style>
	.button-cont {
		display: flex;
		flex-direction: column;
		gap: var(--sm);
		align-items: center;
		margin: var(--lg) 0px;
	}
	.download-button {
		width: max-content;
		display: flex;
		flex-direction: row;
		align-items: center;
		gap: var(--xs);
		padding: var(--xs) var(--md);
		border-radius: var(--sm);
		background: linear-gradient(10deg, #1a1a1a, #3c3c3c);
	}
	.download-button.light-mode {
		background: linear-gradient(10deg, #ececec, #f5f5f5);
	}
	.download-button.disabled {
		background: var(--bg-2);
		border: 1px solid var(--stroke);
	}
	.download-button > h3 {
		color: white;
	}
	.download-button.light-mode > h3 {
		color: black;
	}
	.download-button.disabled > h3 {
		color: var(--subtext);
	}
	.download-button > img {
		width: 10px;
	}
	.version-cont {
		background-color: var(--bg-3);
		padding: var(--xxs) var(--xs);
		border-radius: var(--xs);
	}
</style>
