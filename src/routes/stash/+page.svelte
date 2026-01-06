<script>
	import MiniChip from '$lib/stash/miniChip.svelte';
	import DownloadButton from '$lib/stash/downloadButton.svelte';
	import Modal from '$lib/modal.svelte';
	import SuccessChip from '$lib/successChip.svelte';
	import { mobileScreen } from '$lib/stores/screenSize';
	import { isVerified, firstTimeVerify, activeSuccess } from '$lib/stores/verification.js';

	import StashHero from '$lib/stash/StashHero.svelte';
	import StashStepsCarousel from '$lib/stash/StashStepsCarousel.svelte';
	import StashFeatures from '$lib/stash/StashFeatures.svelte';
	import StashCTA from '$lib/stash/StashCTA.svelte';

	//let { data } = $props();

	// onMount(() => {
	// 	if (localStorage.getItem('waitlist') === 'true') {
	// 		onWaitlist = true;
	// 	}
	// });
</script>

<Modal
	formSuccess={() => {
		$activeSuccess = true;
	}}
	emailType="stash"
	cornerShading={false}
	submitText="Send Download Link"
>
	{#snippet headingText()}
		<div class="heading-cont">
			<MiniChip />
			<h1 class="text-center medium">Get Stash for macOS</h1>
			<h3 class="text-center light">
				And get early access to new<br />features and releases for the app!
			</h3>
		</div>
	{/snippet}

	{#snippet imageComp()}
		<img class="modal-image" src="/images/stash/stash-modal-image.jpg" alt="macOS dock app bar" />
	{/snippet}
</Modal>

<div class:active={$activeSuccess} class="success-chip-cont">
	<SuccessChip closeChip={() => ($activeSuccess = false)}>
		{#if $firstTimeVerify && $mobileScreen}
			<h4>Resources unlocked!</h4>
		{:else if $firstTimeVerify}
			<h4>All resources unlocked on this device!</h4>
		{:else if $mobileScreen}
			<h4>Success!</h4>
		{:else}
			<h4>Success! Your download link has been sent.</h4>
		{/if}
	</SuccessChip>
</div>

<StashHero />
<StashStepsCarousel />
<StashFeatures />
<StashCTA />

<style>
	.modal-image {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
		border-radius: var(--md);
	}

	.heading-cont {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--md);
	}

	.success-chip-cont {
		position: fixed;
		bottom: -40px;
		left: 50%;
		transform: translateX(-15%);
		z-index: 4;
		transition: bottom 0.5s ease-in-out;
	}

	@media screen and (max-width: 700px) {
		.success-chip-cont {
			transform: translateX(-50%);
		}
	}

	.active {
		bottom: var(--md);
	}
</style>
