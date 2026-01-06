<script>
	import { onMount } from 'svelte';

	let { step, isMobile, sliderContainer } = $props();
	let videoElement;

	onMount(() => {
		if (!isMobile || !sliderContainer) return;

		const options = {
			root: sliderContainer,
			rootMargin: '0px',
			threshold: 0.6
		};

		const observer = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				const video = entry.target;

				if (entry.isIntersecting) {
					const playPromise = video.play();
					if (playPromise !== undefined) {
						playPromise.catch((error) => {
							console.log('Autoplay prevented:', error);
						});
					}
				} else {
					video.pause();
					video.currentTime = 0;
				}
			});
		}, options);

		if (videoElement) {
			observer.observe(videoElement);
		}

		return () => observer.disconnect();
	});
</script>

<div class="step-cont">
	<div class="text-content">
		<h3 class="white">{step.text}</h3>
		<h4 class="light subtext">{step.subtext}</h4>
	</div>
	<div class="overlay"></div>
	<div class="video-icon-cont">
		<img src="/icons/video.svg" alt="video icon" class="icon camera" />
	</div>
	<!-- svelte-ignore a11y_media_has_caption -->
	<video
		bind:this={videoElement}
		src={step.video}
		poster={step.thumbnail}
		class={step.class}
		muted
		playsinline
		loop
		preload="metadata"
		draggable="false"
		onmouseenter={function () {
			if (!isMobile) this.play();
		}}
		onmouseleave={function () {
			if (!isMobile) this.pause();
		}}
	></video>
</div>

<style>
	.step-cont {
		position: relative;
		width: 350px;
		height: 250px;
		border-radius: var(--md);
		overflow: hidden;
		display: flex;
		align-items: flex-end;
		scroll-snap-align: center;
		padding: var(--md);
		flex-shrink: 0;
	}

	.video {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		transform: translateZ(0);
		z-index: 0;
	}

	.obj-pos-top-right {
		object-position: top right;
	}

	.overlay {
		position: absolute;
		z-index: 1;
		inset: 0;
		background: linear-gradient(0deg, rgba(0, 0, 0, 0.65) 0%, rgba(0, 0, 0, 0) 40%);
		pointer-events: none;
		z-index: 1;
	}

	.text-content {
		position: relative;
		z-index: 2;
	}

	.white {
		color: white;
	}

	.light.subtext {
		color: var(--stroke);
	}

	.video-icon-cont {
		position: absolute;
		top: var(--xxs);
		left: var(--md);
		transform: translate(-20%, 20%);
		padding: 2px 8px;
		border-radius: 100px;
		background-color: #00000039;
		backdrop-filter: blur(10px);
		z-index: 2;
	}

	.camera {
		position: relative;
		width: var(--sm);
		bottom: 1px;
	}

	@media screen and (max-width: 930px) {
		.step-cont {
			width: 300px;
			height: 206px;
		}
	}
</style>