<script>
	import '../app.css';
	import { trackEvent } from '$lib/utils/ga';
</script>

<div class="home-cont">
	<h1 class="heading">Designing the homepage took longer than making the rest of the site...</h1>
	<h4 class="subheading subtext">So I decided to ship the useful things first (more cool things coming soon!)</h4>
	<div class="button-cont">
		<a onclick={()=> trackEvent('link_click', 'navigate', 'resources')} href="/resources" rel="noopener noreferrer" class="hover link label">
			<img src="/icons/download.svg" alt="download icon" class="icon" />
			<h4 class="link-text">Resources</h4>
		</a>
		<a onclick={()=> trackEvent('link_click', 'navigate', 'submit')} href="/submit" rel="noopener noreferrer" class="hover link label">
			<img src="/icons/file-text.svg" alt="file icon" class="icon" />
			<h4 class="link-text">Submit</h4>
		</a>
		<a onclick={()=> trackEvent('link_click', 'navigate', 'submit')} href="/stash" rel="noopener noreferrer" class="hover link label">
			<img src="/images/stash/mini-icon.webp" alt="file icon" class="stash icon" />
			<h4 class="link-text">Stash</h4>
		</a>
	</div>
</div>

<style>

    .home-cont {
        height: 100dvh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: var(--md);
		padding: 0 var(--md);
    }

    .heading {
        max-width: 500px;
        text-align: center;
    }

    .subheading {
        max-width: 300px;
        text-align: center;
    }

    .button-cont {
        display: flex;
        flex-direction: row;
        gap: var(--sm)
    }

	.label {
		display: flex;
		flex-direction: row;
		align-items: center;
		transition: background-color 0.4s;
		border-radius: var(--xs);
        background-color: var(--bg-2);
        border: 1px solid var(--stroke);
		padding: 6px var(--sm) 6px var(--xs);
		overflow: hidden;
	}

	.hover:hover {
		background-color: var(--bg-3);
	}

	.icon {
		margin-right: var(--xs);
	}

	.stash.icon {
		height: 21px;
		width: 21px;
	}


</style>
