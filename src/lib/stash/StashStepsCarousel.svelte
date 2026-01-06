<script>
	import { onMount } from 'svelte';
	import StepCard from '$lib/stash/StepCard.svelte';

	const stepCards = [
		{
			video: '/images/stash/save.mp4',
			thumbnail: '/images/stash/save-thumbnail.jpg',
			text: '1. Save',
			subtext: 'As simple as ⌘⇧S',
			class: 'video obj-pos-top-right'
		},
		{
			video: '/images/stash/search.mp4',
			thumbnail: '/images/stash/search-thumbnail.jpg',
			text: '2. Search',
			subtext: 'Search for exactly what you mean',
			class: 'video'
		},
		{
			video: '/images/stash/find.mp4',
			thumbnail: '/images/stash/find-thumbnail.jpg',
			text: '3. Find',
			subtext: 'Browse and export the best results',
			class: 'video obj-pos-top-right'
		}
	];

	let sliderContainer = $state();
	let isDragging = $state(false);
	let startX;
	let scrollLeftStart;
	let isMobile = $state(false);

	function handleMouseDown(e) {
		if (isMobile) return;
		isDragging = true;
		sliderContainer.classList.add('active');
		startX = e.pageX - sliderContainer.offsetLeft;
		scrollLeftStart = sliderContainer.scrollLeft;
	}

	function handleMouseLeave() {
		if (isMobile) return;
		isDragging = false;
		sliderContainer.classList.remove('active');
	}

	function handleMouseUp() {
		if (isMobile) return;
		isDragging = false;
		sliderContainer.classList.remove('active');
	}

	function handleMouseMove(e) {
		if (isMobile) return;
		if (!isDragging) return;
		e.preventDefault();
		const x = e.pageX - sliderContainer.offsetLeft;
		const walk = (x - startX) * 1.5;
		sliderContainer.scrollLeft = scrollLeftStart - walk;
	}

	onMount(() => {
		isMobile = window.innerWidth <= 930;

		const handleResize = () => {
			isMobile = window.innerWidth <= 930;
		};

		window.addEventListener('resize', handleResize);
		return () => window.removeEventListener('resize', handleResize);
	});
</script>

<div class="slider-section">
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div
		class="scroll-cont"
		bind:this={sliderContainer}
		onmousedown={handleMouseDown}
		onmouseleave={handleMouseLeave}
		onmouseup={handleMouseUp}
		onmousemove={handleMouseMove}
	>
		{#each stepCards as step}
			<StepCard {step} {isMobile} {sliderContainer} />
		{/each}
	</div>
</div>

<style>
	.slider-section {
		position: relative;
		width: 100%;
		padding: 0px 0px 10vh var(--md);
		margin: auto;
	}

	.scroll-cont {
		display: flex;
		justify-content: center;
		flex-direction: row;
		align-items: center;
		gap: var(--md);
		width: 100%;
		max-width: 1400px;
		scrollbar-width: none;
		scroll-snap-type: x mandatory;
		scroll-behavior: smooth;
		user-select: none;
		touch-action: pan-x;
        margin: auto;
	}

	@media screen and (max-width: 1150px) {
		.scroll-cont {
			overflow-x: scroll;
			padding: 0px var(--side-margin);
			justify-content: flex-start;
			cursor: grab;
		}
	}

	@media screen and (max-width: 930px) {
		.slider-section {
			padding: 0 0 10vh 0;
		}
	}
</style>