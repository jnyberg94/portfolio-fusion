<script>
	import FeatureSection from '$lib/stash/FeatureSection.svelte';

	const features = [
		{
			heading: 'Search by meaning, not keyword',
			text: "Looking for 'warm sunset gradients' or 'minimalist product photography'? Just type it. No titling or tagging needed.",
			image: '/images/stash/search.webp',
			imageClass: 'search-image',
			gridArea: 'top'
		},
		{
			heading: 'Built to be blazing fast.',
			text: '3x smaller than similar applications, and runs in the background without hogging resources.',
			image: '/images/stash/blazing-fast.webp',
			imageClass: 'blazing-image',
			gridArea: 'bottom-left'
		},
		{
			heading: 'Data never leaves your Mac.',
			text: `Everything runs locally. The AI, the search, the storage – it's all on your computer.`,
			image: '/images/stash/privacy.webp',
			imageClass: 'privacy-image',
			gridArea: 'bottom-right'
		}
	];
</script>

<div class="features-section">
	{#each features as feature}
		<FeatureSection {feature} />
	{/each}
</div>

<style>
	.features-section {
		display: grid;
		grid-template-columns: 1fr 1fr;
		grid-template-rows: auto auto;
		grid-template-areas:
			'top top'
			'bottom-left bottom-right';
		gap: var(--xxl);
		padding: 10vh var(--side-margin);
		max-width: 1200px;
		margin: auto;
	}

	@media screen and (max-width: 700px) {
		.features-section {
			display: flex;
			flex-direction: column;
		}
	}
</style>