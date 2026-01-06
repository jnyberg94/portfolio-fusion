<script>
	import ArrowButton from '$lib/arrowButton.svelte';
	import { onMount, tick } from 'svelte';
	//import Slider from './slider.svelte';
	import { trackEvent } from './utils/ga';
	import { popupState, togglePopup } from './stores/popupState';
	import { isVerified } from '$lib/stores/verification';
	let { resource } = $props();

	let current = 0;
	let leftClick = $state(false);
	let rightClick = $state(true);
	let arrowOverride = $state(false);
	let componentRefs = $state([]);
	let videos = $state([]);
	let isProgrammaticScroll = $state(false);
	let sliderContainer;

	//======== Scrolling logic =========//
	function scrollNext() {
		current = Math.max(current - 1, 0);
		scrollToIndex(current);
		console.log(current);
	}

	function scrollPrev() {
		current = Math.min(current + 1, componentRefs.length - 1);
		scrollToIndex(current);
		console.log(current);
	}

	function scrollToIndex(index) {
		const item = componentRefs[index];

		if (!item || !sliderContainer) return;

		const container = sliderContainer;
		const targetScrollLeft = item.offsetLeft;

		container.scrollTo({
			left: targetScrollLeft,
			behavior: 'smooth'
		});
	}

	function updateArrowStates() {
		if (arrowOverride) return;

		if (!sliderContainer || !componentRefs || componentRefs.length <= 2) {
			leftClick = false;
			rightClick = false;
			return;
		}

		const container = sliderContainer;
		const scrollLeft = Math.round(container.scrollLeft);
		const containerWidth = container.clientWidth;

		//can scroll left?
		leftClick = scrollLeft > 0;

		const lastItem = componentRefs[componentRefs.length - 1];
		if (lastItem) {
			const lastItemRightEdge = Math.round(lastItem.offsetLeft + lastItem.clientWidth);
			rightClick = lastItemRightEdge > Math.round(scrollLeft + containerWidth) + 1;
		} else {
			rightClick = false;
		}
	}

	function onScroll() {
		updateArrowStates();

		if (!sliderContainer || componentRefs.length === 0) return;

		const containerScrollLeft = sliderContainer.scrollLeft;
		let newCurrentByScroll = current;
		let minDistance = Infinity;
		let found = false;
		componentRefs.forEach((item, index) => {
			if (!item) return;
			if (
				item.offsetLeft >= containerScrollLeft &&
				item.offsetLeft - containerScrollLeft < minDistance
			) {
				minDistance = item.offsetLeft - containerScrollLeft;
				newCurrentByScroll = index;
				found = true;
			}
		});
		current = newCurrentByScroll;
	}

	//override if the amount of images is less than 4
	//add logic to flip this to false when one goes off the page
	if (resource.images.length < 4) {
		arrowOverride = true;
		leftClick = false;
		rightClick = false;
	}

	//======== DRAG LOGIC START ========//
	let isDragging = $state(false);
	let startX;
	let scrollLeftStart;

	function handleMouseDown(e) {
		isDragging = true;
		sliderContainer.classList.add('active');
		// The starting X position inside the container
		startX = e.pageX - sliderContainer.offsetLeft;
		// The initial scroll position
		scrollLeftStart = sliderContainer.scrollLeft;
	}

	function handleMouseLeave() {
		isDragging = false;
		sliderContainer.classList.remove('active');
	}

	function handleMouseUp() {
		isDragging = false;
		sliderContainer.classList.remove('active');
	}

	function handleMouseMove(e) {
		if (!isDragging) return;
		e.preventDefault(); // Prevents unwanted browser behavior (like image dragging)
		const x = e.pageX - sliderContainer.offsetLeft;
		const walk = (x - startX) * 1.5;
		console.log('walk', walk);
		sliderContainer.scrollLeft = scrollLeftStart - walk;
	}

	//======== DRAG LOGIC END ========//

	//======== Slider aesthetics logic ========//

	let width;
	let cardsThatFit = 0;

	const cardWidth = 300;
	const gap = 12;

	function calculateCards() {
		if (!width) return;

		const screenWidth = window.innerWidth;
		const containerWidth = width.clientWidth;
		const maxCards = Math.floor((containerWidth + gap) / (cardWidth + gap));

		cardsThatFit = maxCards;

		if (sliderContainer && screenWidth >= 1600) {
			const newWidth = cardsThatFit * cardWidth + (cardsThatFit - 1) * gap;
			sliderContainer.style.width = `${newWidth}px`;
		} else {
			sliderContainer.style.width = '100%';
		}
	}

	function handleDownload(action) {
		$isVerified = !!localStorage.getItem('verified');

		if (!$isVerified) {
			togglePopup();
			trackEvent('access_resource', 'cold_access', resource.title);
			return;
		}

		if (action === 'preview') {
			window.open(resource.figmaLink, '_blank', 'noopener');
			trackEvent('access_resource', 'warm_access_preview', resource.title);
		} else if (action === 'download') {
			console.log(resource.figmaDownload);
			const a = document.createElement('a');
			a.href = resource.figmaDownload;
			a.download = resource.figmaDownload;
			document.body.appendChild(a);
			a.click();
			document.body.removeChild(a);
			trackEvent('access_resource', 'warm_access_download', resource.title);
		} else {
			console.error('Button type does not exist');
		}
	}

	onMount(() => {
		calculateCards();

		if (sliderContainer) {
			sliderContainer.scrollLeft = 0;
			current = 0;
		}

		window.addEventListener('resize', calculateCards);
		return () => window.removeEventListener('resize', calculateCards);
	});
</script>

<div id={resource.slug} class="resource" bind:this={width}>
	<div class="main-cont">
		<a href={resource.watchLink} class="youtube">
			<div class="icon-cont">
				<img src="/icons/play.svg" alt="play" class="play icon" />
			</div>
			<img src={resource.thumbnail} alt="thumbnail" class="thumbnail" />
		</a>

		<div class="text-cont">
			<h2 class="title bold">{resource.title}</h2>
			<div class="button-cont">
				<button class="preview" onclick={() => handleDownload('preview')}>
					<h4 class="preview-text subtext mobile-small">Preview</h4>
				</button>
				<button class="button download" onclick={() => handleDownload('download')}>
					<img src="/icons/download-2.svg" alt="download" class="download-icon icon" />
					<h4 class="mobile-small">Download</h4>
				</button>
			</div>
		</div>
	</div>
	<div class="slider-cont">
		<!-- svelte-ignore a11y_no_static_element_interactions -->
		<div
			class="slide-elem"
			bind:this={sliderContainer}
			onscroll={onScroll}
			onmousedown={handleMouseDown}
			onmouseleave={handleMouseLeave}
			onmouseup={handleMouseUp}
			onmousemove={handleMouseMove}
		>
			{#each resource.images as media, index}
				<div bind:this={componentRefs[index]} class="img-cont">
					{#if media.video}
						<div class="video-icon-cont">
							<img
								src="/icons/video.svg"
								alt="video icon"
								class="icon camera"
								loading="lazy"
								decoding="async"
							/>
						</div>
						<!-- svelte-ignore a11y_media_has_caption -->
						<video
							src={media.video}
							class="img video"
							preload="none"
							muted
							playsinline
							loop
							draggable="false"
							onmouseenter={function () {
								this.play();
							}}
							onmouseleave={function () {
								this.pause();
							}}
						></video>
					{:else}
						<img src={media.image} alt="Component" class="img" draggable="false" />
					{/if}
				</div>
			{/each}
			<ArrowButton arrowType={'left mobile-modified'} active={leftClick} onclick={scrollNext} />
			<ArrowButton arrowType={'right mobile-modified'} active={rightClick} onclick={scrollPrev} />
		</div>
	</div>
</div>

<style>
	.resource {
		margin: 0px var(--side-margin);
		display: flex;
		flex-direction: column;
		align-items: start;
		max-width: 1236px;
		width: 100%;
	}

	.slider-cont {
		position: relative;
	}

	.slide-elem {
		cursor: grab;
		display: flex;
		flex-direction: row;
		gap: var(--sm);
		overflow-x: auto;
		scrollbar-width: none;
		scroll-snap-type: x mandatory;
		scroll-behavior: smooth;
		cursor: grab;
		user-select: none;
		touch-action: pan-x;
	}

	.slide-elem::-webkit-scrollbar {
		display: none;
	}

	.slide-elem:active {
		cursor: grabbing;
	}

	.img-cont {
		position: relative;
		display: flex;
		justify-content: center;
		align-items: center;
		width: 300px;
		aspect-ratio: 16 / 9;
		border: 1px solid var(--stroke);
		border-radius: var(--sm);
		overflow: hidden;
		scroll-snap-align: start; /*center*/
		flex-shrink: 0;
		-webkit-user-drag: none;
		-webkit-user-select: none;
		user-select: none;
	}

	.main-cont {
		display: flex;
		width: 100%;
		flex-direction: row;
		gap: var(--md);
		margin-bottom: var(--sm);
	}

	.thumbnail {
		width: 120px;
		border-radius: var(--xs);
	}

	.text-cont {
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		align-items: center;
		align-self: center;
		width: 100%;
		height: min-content;
		gap: var(--xs);
	}

	.button-cont {
		display: flex;
		flex-direction: row;
		gap: var(--md);
	}

	.button {
		border-radius: 1000px;
		padding: var(--xxs) var(--sm);
		display: flex;
		flex-direction: row;
	}

	.preview-text {
		text-decoration: underline;
	}

	.youtube {
		position: relative;
	}

	.icon-cont {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		padding: 5px 10px;
		border-radius: 100px;
		background-color: #ffffff39;
		backdrop-filter: blur(10px);
	}

	.video-icon-cont {
		position: absolute;
		top: 0%;
		right: 0%;
		transform: translate(-20%, 20%);
		padding: 2px 8px;
		border-radius: 100px;
		background-color: #00000039;
		backdrop-filter: blur(10px);
	}

	.camera {
		position: relative;
		width: var(--sm);
		bottom: 1px;
	}

	.play {
		display: block;
	}

	.download {
		background-color: var(--button);
		color: white;
	}

	.download-icon {
		height: var(--md);
		margin-right: var(--xxs);
	}

	.img {
		object-fit: cover;
		width: 100%;
	}

	@media screen and (max-width: 1600px) {
		.resource {
			display: block;
			padding-left: var(--side-margin);
			max-width: none;
		}

		.main-cont {
			padding-right: var(--side-margin);
		}

		.slide-elem {
			padding-right: var(--side-margin);
		}
	}

	@media screen and (max-width: 930px) {
		.main-cont {
			gap: var(--xs);
		}

		.img-cont {
			width: 240px;
		}

		.button-cont {
			flex-direction: column-reverse;
			align-items: flex-end;
			gap: var(--xs);
		}

		.thumbnail {
			width: 80px;
			border-radius: var(--xxs);
		}

		.mobile-small {
			font-size: 12px;
		}

		.download-icon {
			width: var(--sm);
		}
	}
</style>
