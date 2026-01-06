<script>
	import Resource from '$lib/resource.svelte';
	import ResourcesModal from '$lib/resourcesModal.svelte';
	import SuccessChip from '$lib/successChip.svelte';
	import CTA from '$lib/CTA.svelte';
	import { popupState } from '$lib/stores/popupState.js';
	// import { onMount } from 'svelte';
	import { replaceState } from '$app/navigation';
	import { page } from '$app/stores';
	import { isVerified, firstTimeVerify, activeSuccess } from '$lib/stores/verification.js';
	import Modal from '$lib/modal.svelte';
	import ComponentWheel from '$lib/componentWheel.svelte';

	let { data } = $props();
	// let isVerified = $state(false);
	// let activeSuccess = $state(false);
	// let firstTimeVerify = $state(false);
	const arrData = $derived(data.resources);

	const resources = $derived(
		arrData.sort((a, b) => {
			const [dayA, monthA, yearA] = a.date.split('-').map(Number);
			const [dayB, monthB, yearB] = b.date.split('-').map(Number);
			const dateA = new Date(yearA, monthA - 1, dayA);
			const dateB = new Date(yearB, monthB - 1, dayB);
			return dateB - dateA; // Newest first
		})
	);

	$effect(() => {
		const url = new URL(window.location.href);
		const resourceSection = url.searchParams.get('scrollTo');
		if (resourceSection) {
			const el = document.getElementById(resourceSection);
			if (el) {
				el.scrollIntoView({ behavior: 'smooth', block: 'center' });
			}
		}
	});

	// onMount(async () => {
	// 	if (localStorage.getItem('verified') === 'true') {
	// 		isVerified = true;
	// 		return;
	// 	}

	// 	const url = new URL(window.location.href);
	// 	const token = url.searchParams.get('token');
	// 	if (!token) return;

	// 	const res = await fetch('/api/transactional-email/verify-token', {
	// 		method: 'POST',
	// 		headers: {
	// 			'Content-Type': 'application/json'
	// 		},
	// 		body: JSON.stringify({ token })
	// 	});

	// 	if (res.ok) {
	// 		localStorage.setItem('verified', 'true');
	// 		isVerified = true;
	// 		firstTimeVerify = true;
	// 		activeSuccess = true;
	// 		setTimeout(() => (activeSuccess = false), 5000);

	// 		url.searchParams.delete('token');
	// 		replaceState(`${url.pathname}${url.search}${url.hash}`, {});
	// 	}
	// });
</script>

<Modal
	formSuccess={() => {
		$activeSuccess = true;
	}}
	emailType="resources"
	cornerShading={true}
	submitText="Let's Go!"
>
	{#snippet headingText()}
		<div class="heading-cont">
			<h1 class="text-center medium">Join 2200+ Designers using these UI components</h1>
			<h3 class="text-center light">
				And get early access to new UI<br />components added, all for free
			</h3>
		</div>
	{/snippet}

	{#snippet imageComp()}
		<div class="component-wheel-cont">
			<ComponentWheel />
		</div>
	{/snippet}
</Modal>

<div class:active={$activeSuccess} class="success-chip-cont">
	<SuccessChip closeChip={() => ($activeSuccess = false)}>
		{#if $firstTimeVerify}
			<h4>All resources unlocked on this device!</h4>
		{:else}
			<h4>Success! Your download link is on its way</h4>
		{/if}
	</SuccessChip>
</div>

<div class="resources">
	<h1 class="title bold">
		A growing collection of Figma components from my design videos and builds.
	</h1>
	<div class="resources-cont">
		{#each resources as resource (resource.title)}
			<Resource {resource} />
		{/each}
	</div>

	<CTA />
</div>

<style>
	.title {
		max-width: 500px;
		text-align: center;
		margin: 10vh auto;
	}

	.resources-cont {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--xxxl);
	}

	.success-chip-cont.active {
		bottom: var(--md);
	}

	.success-chip-cont {
		position: fixed;
		bottom: -40px;
		left: 50%;
		transform: translateX(-15%);
		z-index: 1;
		transition: bottom 0.5s ease-in-out;
	}

	@media screen and (max-width: 930px) {
		.success-chip-cont {
			transform: translateX(-50%);
		}
	}

	/* modal */

	.component-wheel-cont {
		max-height: 500px;
		overflow: hidden;
		margin: -4px 0px;
	}

	.heading-cont {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: var(--md);
	}

</style>
