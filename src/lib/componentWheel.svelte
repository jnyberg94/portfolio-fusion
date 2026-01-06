<!-- <script>
	const items = [
		{ link: '/images/uploads/Anim2.webm', type: 'video' },
		{ link: '/images/uploads/Base-4.webp', type: 'image' },
		{ link: '/images/uploads/234798151.webp', type: 'image' },
		{ link: '/images/uploads/Anim3.webm', type: 'video' },
		{ link: '/images/uploads/97278964.webp', type: 'image' },
		{ link: '/images/uploads/Anim9.webm', type: 'video' }
	];

	let containerRef = $state(null);
	let totalHeight = $state(0);
	let translateY = $state(0);

	$effect(() => {
		if (!containerRef || items.length === 0) return;

		const track = containerRef.querySelector('.wheel-track');
		if (track) {
			const firstItem = track.querySelector('.img-cont');
			if (firstItem) {
				const itemHeight = firstItem.offsetHeight;
				const gap = parseFloat(getComputedStyle(track).gap) || 0;
				
				totalHeight = (itemHeight + gap) * items.length;
			}
		}

		let animationId;
		const speed = 1;

		const animate = () => {
			translateY -= speed;
			if (Math.abs(translateY) >= totalHeight) {
				translateY = 0;
			}
			animationId = requestAnimationFrame(animate);
		};

		animationId = requestAnimationFrame(animate);

		return () => {
			if (animationId) {
				cancelAnimationFrame(animationId);
			}
		};
	});
</script>

<div class="wheel-container" bind:this={containerRef}>
	<div class="wheel-track" style="transform: translateY({translateY}px)">
		{#each items as item, i (i)}
			<div class="img-cont">
				{#if item.type === 'video'}
					<video src={item.link} autoplay loop muted playsinline></video>
				{:else}
					<img src={item.link} alt="Wheel item {i}" />
				{/if}
			</div>
		{/each}

		{#each items as item, i (`duplicate-${i}`)}
			<div class="img-cont">
				{#if item.type === 'video'}
					<video src={item.link} autoplay loop muted playsinline></video>
				{:else}
					<img src={item.link} alt="Wheel item duplicate {i}" />
				{/if}
			</div>
		{/each}
	</div>
</div>

<style>
	.wheel-container {
		overflow: hidden;
		height: 100%;
		width: 100%;
	}

	.wheel-track {
		display: flex;
		flex-direction: column;
		gap: var(--xxs);
		will-change: transform;
	}

	.img-cont img,
	.img-cont video {
		width: 100%;
		height: auto;
		display: block;
		object-fit: cover;
	}

	.img-cont {
		position: relative;
		display: flex;
		justify-content: center;
		align-items: center;
		width: 100%;
		aspect-ratio: 16 / 9;
		border: 1px solid var(--stroke);
		border-radius: var(--sm);
		overflow: hidden;
		flex-shrink: 0;
	}
</style> -->



<script>
    import { onMount, onDestroy } from 'svelte';

    const items = [
        { link: '/images/uploads/Anim2.webm', type: 'video' },
        { link: '/images/uploads/Base-4.webp', type: 'image' },
        { link: '/images/uploads/234798151.webp', type: 'image' },
        { link: '/images/uploads/Anim3.webm', type: 'video' },
        { link: '/images/uploads/97278964.webp', type: 'image' },
        { link: '/images/uploads/Anim9.webm', type: 'video' }
    ];

    let containerRef = $state(null);
    let trackRef = $state(null); // Reference specifically for the track
    let totalHeight = $state(0);
    let translateY = $state(0);

    // $effect(() => {
    //     if (!trackRef) return;

    //     // 1. Setup ResizeObserver
    //     // This recalculates height whenever images load or window resizes
    //     const resizeObserver = new ResizeObserver(() => {
    //         if (trackRef) {
    //             // We use scrollHeight to get the full height of content
    //             // We divide by 2 because the content is duplicated
    //             totalHeight = trackRef.scrollHeight / 2;
    //         }
    //     });

    //     resizeObserver.observe(trackRef);

    //     // 2. Setup Animation Loop
    //     let animationId;
    //     const speed = 1;

    //     const animate = () => {
    //         // Only animate if we actually have a calculated height
    //         if (totalHeight > 0) {
    //             translateY -= speed;
                
    //             // If we have scrolled past the height of the first set, snap back
    //             if (Math.abs(translateY) >= totalHeight) {
    //                 // Adjust by adding totalHeight to ensure smoothness 
    //                 // (instead of hard setting to 0, which can cause a micro-stutter)
    //                 translateY += totalHeight;
    //             }
    //         }
    //         animationId = requestAnimationFrame(animate);
    //     };

    //     animationId = requestAnimationFrame(animate);

    //     return () => {
    //         if (animationId) cancelAnimationFrame(animationId);
    //         resizeObserver.disconnect();
    //     };
    // });
</script>

<div class="wheel-container">
    <div class="wheel-track">
        {#each items as item, i (i)}
            <div class="img-cont">
                {#if item.type === 'video'}
                    <video preload="auto" src={item.link} autoplay loop muted playsinline></video>
                {:else}
                    <img src={item.link} alt="" loading="eager" />
                {/if}
            </div>
        {/each}
        
        {#each items as item, i (`duplicate-${i}`)}
            <div class="img-cont">
                {#if item.type === 'video'}
                    <video src={item.link} autoplay loop muted playsinline></video>
                {:else}
                    <img src={item.link} alt="" loading="eager" />
                {/if}
            </div>
        {/each}
    </div>
</div>

<style>
    .wheel-container {
        overflow: hidden;
        height: 100%;
        width: 100%;
        position: relative;
        transform: translateZ(0); 
    }

    .wheel-track {
        display: flex;
        flex-direction: column;
        gap: var(--xxs);
        animation: scroll-vertical 20s linear infinite;
    }

    @keyframes scroll-vertical {
        from { transform: translateY(0); }
        to { transform: translateY(-50%); }
    }

    .img-cont img,
    .img-cont video {
        width: 100%;
        height: 100%;
        display: block;
        object-fit: cover;
    }

    .img-cont {
        position: relative;
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        aspect-ratio: 16 / 9;
        border: 1px solid var(--stroke);
        border-radius: var(--sm);
        overflow: hidden;
        flex-shrink: 0;
        background-color: #f0f0f0; 
    }
</style>
