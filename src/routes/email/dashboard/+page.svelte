<!--routes/email-dashboard/+page.svelte-->
<script>
	import TiptapEditor from '$lib/form/TipTapEditor.svelte';

	let { data } = $props();

	let subject = $state('');
	let messageStream = $state('broadcast');
	let testEmail = $state('');
	let htmlContent = $state('');
	let showHistory = $state(false);

	let isSending = $state(false);
	let isSendingTest = $state(false);
	let isSaving = $state(false);
	let responseMessage = $state({ type: '', text: '' });

	function handleEditorUpdate(html) {
		htmlContent = html;
	}

	async function saveEmail(status = 'draft') {
		if (!subject.trim() || !htmlContent.trim()) {
			responseMessage = { type: 'error', text: 'Subject and content required to save' };
			return;
		}

		isSaving = true;
		try {
			const response = await fetch('/api/bulk-email-dashboard/save-email', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					subject,
					htmlBody: htmlContent,
					messageStream,
					status
				})
			});

			const result = await response.json();
			if (response.ok) {
				responseMessage = { type: 'success', text: 'Saved successfully!' };
				// Refresh history
				//window.location.reload();
			} else {
				responseMessage = { type: 'error', text: result.message };
			}
		} catch (err) {
			console.error('Save error:', err);
			responseMessage = { type: 'error', text: 'Failed to save' };
		} finally {
			isSaving = false;
		}
	}

	function loadEmail(email) {
		subject = email.subject;
		messageStream = email.messageStream || 'broadcast';
		htmlContent = email.content;
		showHistory = false;
		responseMessage = { type: 'success', text: 'Email loaded!' };
	}

	async function sendTestEmail(event) {
		event.preventDefault();

		if (!testEmail.trim()) {
			responseMessage = { type: 'error', text: 'Please enter a test email address.' };
			return;
		}

		if (!subject.trim() || !htmlContent.trim()) {
			responseMessage = {
				type: 'error',
				text: 'Subject and HTML content cannot be empty.'
			};
			return;
		}

		isSendingTest = true;
		responseMessage = { type: '', text: '' };

		try {
			await saveEmail();

			const response = await fetch('/api/bulk-email-dashboard/send-test', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({
					subject,
					htmlBody: htmlContent,
					messageStream,
					testEmail
				})
			});

			const result = await response.json();

			if (response.ok) {
				responseMessage = { type: 'success', text: `Test email sent to ${testEmail}!` };
			} else {
				responseMessage = {
					type: 'error',
					text: result.message || 'Failed to send test email.'
				};
			}
		} catch (err) {
			console.error('Error sending test email:', err);
			responseMessage = { type: 'error', text: 'Could not connect to the server.' };
		} finally {
			isSendingTest = false;
		}
	}

	async function sendBroadcast(event) {
		event.preventDefault();
		isSending = true;
		responseMessage = { type: '', text: '' };

		if (!subject.trim() || !htmlContent.trim()) {
			responseMessage = {
				type: 'error',
				text: 'Subject and HTML content cannot be empty.'
			};
			isSending = false;
			return;
		}

		const broadcastData = {
			subject,
			htmlBody: htmlContent, //ADD wrapEmailWithStyles(htmlContent)
			messageStream
		};

		try {
			const response = await fetch('/api/bulk-email-dashboard/send-bulk', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(broadcastData)
			});

			const result = await response.json();

			if (response.ok) {
				responseMessage = { type: 'success', text: result.message };
				// Auto-save as sent
				await saveEmail('sent');
				subject = '';
				htmlContent = '';
			} else {
				await saveEmail();
				responseMessage = {
					type: 'error',
					text: result.message || 'An unknown error occurred.'
				};
			}
		} catch (err) {
			console.error('Error sending broadcast:', err);
			responseMessage = {
				type: 'error',
				text: 'Could not connect to the server. Please try again.'
			};
		} finally {
			isSending = false;
		}
	}

// 	function wrapEmailWithStyles(htmlContent) {
// 		return `
//     <style>
//       @media only screen and (min-width: 600px) {
//         .email-image {
//           max-width: 40% !important;
//           height: auto !important;
//         }
//       }
//       .email-image {
//         max-width: 100%;
//         height: auto;
//         display: block;
//       }
//     </style>
//     ${htmlContent}
//   `;
// 	}
</script>

<div class="dashboard-wrapper">
	<header class="main-header">
		<div class="header-content">
			<div>
				<h1>Postmark Broadcasts</h1>
				<p class="subtext">Create, preview, and send your broadcast emails.</p>
			</div>
			<button onclick={() => (showHistory = !showHistory)} class="history-toggle">
				{showHistory ? 'Hide' : 'Show'} History
			</button>
		</div>
	</header>

	<div class="composer-grid">
		<div class="editor-pane">
			<h2>Compose Message</h2>
			<form onsubmit={sendBroadcast} class="editor-form">
				<div class="form-group">
					<label for="subject">Subject</label>
					<input
						id="subject"
						type="text"
						placeholder="Your email subject line"
						bind:value={subject}
						disabled={isSending || isSendingTest}
					/>
				</div>
				<div class="form-group">
					<label for="message-stream">Message Stream</label>
					<input
						id="message-stream"
						type="text"
						bind:value={messageStream}
						disabled={isSending || isSendingTest}
					/>
				</div>
				<div class="form-group html-group">
					<!-- svelte-ignore a11y_label_has_associated_control -->
					<label>Email Content</label>
					<TiptapEditor
						content={htmlContent}
						onUpdate={handleEditorUpdate}
						disabled={isSending || isSendingTest}
					/>
				</div>

				<div class="form-actions">
					<button
						type="button"
						onclick={() => saveEmail('draft')}
						class="save-button"
						disabled={isSaving || isSending || isSendingTest}
					>
						{isSaving ? 'Saving...' : 'Save Draft'}
					</button>

					<div class="test-email-section">
						<input
							type="email"
							placeholder="your-email@example.com"
							bind:value={testEmail}
							disabled={isSending || isSendingTest}
							class="test-email-input"
						/>
						<button
							type="button"
							onclick={sendTestEmail}
							class="test-button"
							disabled={isSending || isSendingTest}
						>
							{#if isSendingTest}
								Sending Test...
							{:else}
								Send Test
							{/if}
						</button>
					</div>

					<button type="submit" class="send-button" disabled={isSending || isSendingTest}>
						{#if isSending}
							Sending...
						{:else}
							Send Broadcast
						{/if}
					</button>

					{#if responseMessage.text}
						<div class="response-message {responseMessage.type}">
							{responseMessage.text}
						</div>
					{/if}
				</div>
			</form>
		</div>

		<div class="preview-pane">
			<h2>Live Preview</h2>
			<div class="preview-content-wrapper">
				<iframe srcdoc={htmlContent} title="Email Preview" frameborder="0"></iframe>
			</div>
		</div>
	</div>

	{#if showHistory}
		<div class="history-panel">
			<h2>Email History</h2>
			{#if data.emails && data.emails.length > 0}
				<div class="email-list">
					{#each data.emails as email}
						<button class="email-item" onclick={() => loadEmail(email)}>
							<div class="email-header">
								<strong>{email.subject}</strong>
								<span class="status {email.status}">{email.status}</span>
							</div>
							<div class="email-meta">
								{new Date(email.createdAt).toLocaleDateString()} at {new Date(
									email.createdAt
								).toLocaleTimeString()}
							</div>
						</button>
					{/each}
				</div>
			{:else}
				<p class="no-history">No saved emails yet. Send or save a draft to see it here.</p>
			{/if}
		</div>
	{/if}
</div>

<style>
	:global(h1, h2, h3) {
		font-family: 'Geist', sans-serif;
		font-weight: 600;
	}
	:global(h4, h5, input, label, textarea, span, li, p, th, td, button) {
		font-family: 'DM Sans', sans-serif;
		font-weight: 400;
	}

	.dashboard-wrapper {
		width: 100%;
		margin: 0 auto;
		padding: var(--xxl, 48px) var(--lg);
		display: flex;
		flex-direction: column;
		gap: var(--xxl, 48px);
	}

	.main-header {
		padding-bottom: var(--lg, 24px);
		border-bottom: 1px solid var(--stroke, #e0e0e0);
	}

	.header-content {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.main-header h1 {
		font-size: 32px;
		color: var(--text, #000000);
	}

	.main-header p {
		font-size: 17px;
		margin-top: var(--xs, 8px);
		color: var(--subtext, #7d7d7d);
	}

	.history-toggle {
		background-color: var(--bg-2, #f5f5f5);
		color: var(--text, #000000);
		padding: var(--sm, 12px) var(--lg, 24px);
		border-radius: var(--xs, 8px);
		border: 1px solid var(--stroke, #e0e0e0);
		font-size: 15px;
		font-weight: 600;
		cursor: pointer;
		transition: background-color 0.2s;
	}

	.history-toggle:hover {
		background-color: var(--stroke, #e0e0e0);
	}

	.composer-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: var(--xl, 32px);
		min-height: 700px;
	}

	.editor-pane,
	.preview-pane {
		background-color: var(--bg-2, #f5f5f5);
		border: 1px solid var(--stroke, #e0e0e0);
		border-radius: var(--radius, 16px);
		padding: var(--lg, 24px);
		display: flex;
		flex-direction: column;
	}

	.editor-pane h2,
	.preview-pane h2 {
		font-size: 22px;
		color: var(--text, #000000);
		padding-bottom: var(--md, 16px);
		border-bottom: 1px solid var(--stroke, #e0e0e0);
		margin-bottom: var(--lg, 24px);
	}

	.editor-form {
		display: flex;
		flex-direction: column;
		gap: var(--lg, 24px);
		height: 100%;
	}

	.form-group {
		display: flex;
		flex-direction: column;
		gap: var(--sm, 12px);
	}
	.form-group.html-group {
		flex-grow: 1;
		display: flex;
		flex-direction: column;
	}

	label {
		font-size: 15px;
		font-weight: 600;
		font-family: 'DM Sans';
		color: var(--text, #000000);
	}

	input {
		width: 100%;
		padding: var(--sm, 12px) var(--md, 16px);
		border-radius: var(--xs, 8px);
		border: 1px solid var(--stroke, #e0e0e0);
		background-color: var(--bg-1, #fafafa);
		font-size: 16px;
		transition:
			border-color 0.3s var(--transition, ease),
			box-shadow 0.3s var(--transition, ease);
	}

	input:focus {
		outline: none;
		border-color: var(--button, #161618);
		box-shadow: 0 0 0 2px rgba(62, 62, 62, 0.2);
	}

	.test-email-section {
		display: flex;
		gap: 10px;
		margin-bottom: 12px;
	}

	.test-email-input {
		flex: 1;
	}

	.save-button {
		background-color: #68d391;
		color: #1a1a1a;
		padding: var(--sm, 12px) var(--lg, 24px);
		border-radius: var(--xs, 8px);
		font-size: 16px;
		font-weight: 600;
		font-family: 'DM Sans';
		align-self: flex-start;
		border: none;
		cursor: pointer;
		transition: opacity 0.2s;
		margin-bottom: 12px;
	}

	.save-button:hover:not(:disabled) {
		opacity: 0.85;
	}

	.save-button:disabled {
		opacity: 0.6;
		cursor: not-allowed;
	}

	.test-button {
		background-color: #4a90e2;
		color: white;
		padding: var(--sm, 12px) var(--lg, 24px);
		border-radius: var(--xs, 8px);
		font-size: 16px;
		font-weight: 600;
		font-family: 'DM Sans';
		white-space: nowrap;
		transition:
			transform 0.2s var(--transition, ease),
			opacity 0.2s var(--transition, ease);
		border: none;
		cursor: pointer;
	}

	.test-button:hover:not(:disabled) {
		opacity: 0.85;
		transform: translateY(-2px);
	}

	.test-button:disabled {
		opacity: 0.6;
		cursor: not-allowed;
		transform: none;
	}

	.send-button {
		background-color: var(--button, #161618);
		color: var(--bg-1, #fafafa);
		padding: var(--sm, 12px) var(--lg, 24px);
		border-radius: var(--xs, 8px);
		font-size: 16px;
		font-weight: 600;
		font-family: 'DM Sans';
		align-self: flex-start;
		transition:
			transform 0.2s var(--transition, ease),
			opacity 0.2s var(--transition, ease);
		border: none;
		cursor: pointer;
	}

	.send-button:hover:not(:disabled) {
		opacity: 0.85;
		transform: translateY(-2px);
	}

	.send-button:disabled {
		opacity: 0.6;
		cursor: not-allowed;
		transform: none;
	}

	.preview-content-wrapper {
		flex-grow: 1;
		background-color: #fff;
		border-radius: 8px;
		overflow: hidden;
	}

	.preview-content-wrapper iframe {
		width: 100%;
		height: 100%;
	}

	.form-actions {
		margin-top: auto;
	}

	.response-message {
		padding: 12px 16px;
		margin-top: 12px;
		border-radius: var(--xs, 8px);
		border: 1px solid;
		font-size: 15px;
		text-align: center;
	}
	.response-message.success {
		background-color: #e6f9f0;
		border-color: #68d391;
		color: #2c7a7b;
	}
	.response-message.error {
		background-color: #fff5f5;
		border-color: #fc8181;
		color: #c53030;
	}

	.history-panel {
		background-color: var(--bg-2, #f5f5f5);
		border: 1px solid var(--stroke, #e0e0e0);
		border-radius: var(--radius, 16px);
		padding: var(--lg, 24px);
	}

	.history-panel h2 {
		font-size: 22px;
		margin-bottom: var(--lg, 24px);
		padding-bottom: var(--md, 16px);
		border-bottom: 1px solid var(--stroke, #e0e0e0);
	}

	.email-list {
		display: flex;
		flex-direction: column;
		gap: var(--sm, 12px);
	}

	.email-item {
		background-color: white;
		border: 1px solid var(--stroke, #e0e0e0);
		border-radius: var(--xs, 8px);
		padding: var(--md, 16px);
		text-align: left;
		cursor: pointer;
		transition: background-color 0.2s;
	}

	.email-item:hover {
		background-color: var(--bg-1, #fafafa);
	}

	.email-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: var(--xs, 8px);
	}

	.status {
		padding: 4px 8px;
		border-radius: 4px;
		font-size: 12px;
		font-weight: 600;
		text-transform: uppercase;
	}

	.status.draft {
		background-color: #fef3c7;
		color: #92400e;
	}

	.status.sent {
		background-color: #d1fae5;
		color: #065f46;
	}

	.email-meta {
		font-size: 14px;
		color: var(--subtext, #7d7d7d);
	}

	.no-history {
		color: var(--subtext, #7d7d7d);
		text-align: center;
		padding: var(--xl, 32px);
	}

	@media screen and (max-width: 1400px) {
		.composer-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
