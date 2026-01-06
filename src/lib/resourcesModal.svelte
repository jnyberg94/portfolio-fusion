<script>
	import { popupState, togglePopup } from './stores/popupState';
	import Input from './form/input.svelte'
	import { browser } from '$app/environment';
	import Checkbox from './form/checkbox.svelte';
	import Submit from './form/submit.svelte';

	let { formSuccess } = $props()

	let email = $state('');
	let checked = $state(true)
	let disable = $state(false)
	let emailInput = $state()

	$effect(() => {
		if (browser) {
			if ($popupState) {
				scrollY = window.scrollY;

				document.body.classList.add('scroll-lock');
				document.body.style.top = `-${scrollY}px`;
				setTimeout(() => emailInput?.focus(), 50)
			} else {
				document.body.classList.remove('scroll-lock');

				document.body.style.top = '';
				window.scrollTo(0, scrollY);
			}
		}
	});

	async function sendEmail(email, consented) {
		try {
			disable = true
			const emailType = 'resources'

			const response = await fetch('api/transactional-email/send-email', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({ email, consented, emailType })
			});

			if (response.ok) {
				togglePopup()
				formSuccess()
			} else {
				throw new Error(`Error: ${response.status}`);
			}


		} catch (error) {
			console.error('Error contacting backend:', error);
		} finally {
			disable = false
		}
	}
</script>

<div class="email-capture" class:active={$popupState}>
	<button class="close-button" onclick={togglePopup}>
		<img src="/icons/x.svg" alt="close" class="icon" />
	</button>

	<div class="text-cont">
		<h1 class="title text">Join 2200+ Designers using these UI components</h1>
		<h3 class="text light">And get early access to new UI<br />components added, all for free</h3>
	</div>

	<form class="form-cont" onsubmit={(event)=> event.preventDefault()}>

		<Input bind:value={email} bind:inputElement={emailInput} label="Email" placeholder="panic@thedis.co" autofocus={true}/>

		<Checkbox bind:value={checked} content='I agree to receive emails about<br>new resources and videos'/>

		<Submit {disable} placeholder="Let's Go!" submitAction={()=> sendEmail(email, checked)} />

	</form>
</div>

<style>
	.email-capture {
		position: fixed;
		top: 50%;
		left: 50%;
		flex-direction: column;
		align-items: center;
		background-color: var(--bg-1);
		padding: var(--xl) var(--xxxl);
		border-radius: calc(var(--radius) * 2);
		transform: translate(-50%, -50%);
		display: none;
		z-index: 6;
	}

	.active {
		display: flex;
	}

	.close-button {
		position: absolute;
		top: var(--md);
		right: var(--md);
	}

	.title {
		margin-bottom: var(--md);
	}

	.text-cont {
		max-width: 500px;
		margin-bottom: var(--xl);
	}

	.form-cont {
		display: flex;
		flex-direction: column;
	}

	.form-cont {
		display: flex;
		flex-direction: column;
		align-items: center;
		width: 280px;
		gap: 16px;
	}

	.text {
		text-align: center;
	}

	@media screen and (max-width: 700px) {
		.email-capture {
			padding: var(--xl);
		}
	}
</style>
