<!-- $lib/components/TiptapEditor.svelte -->
<script>
	import { onMount, onDestroy } from 'svelte';
	import { Editor } from '@tiptap/core';
	import StarterKit from '@tiptap/starter-kit';
	import Link from '@tiptap/extension-link';
	import Image from '@tiptap/extension-image';

	let { onUpdate, disabled = false, content = '' } = $props();

	let element = $state();
	let editor = $state();
	let isUploading = $state(false);

	onMount(() => {
		editor = new Editor({
			element: element,
			extensions: [
				StarterKit,
				Link.configure({
					openOnClick: false
				}),
				Image.configure({
					HTMLAttributes: {
						style: 'max-width: 100%; width: 500px; height: auto; display: block;',
						class: 'email-image'
					}
				})
			],
			content: content,
			onTransaction: () => {
				editor = editor;
			},
			onUpdate: ({ editor }) => {
				onUpdate(editor.getHTML());
			},
			editable: !disabled
		});
	});

	onDestroy(() => {
		if (editor) {
			editor.destroy();
		}
	});

	// Update editor content when content prop changes
	$effect(() => {
		if (editor && content !== editor.getHTML()) {
			editor.commands.setContent(content);
		}
	});

	// Update editable state when disabled prop changes
	$effect(() => {
		if (editor) {
			editor.setEditable(!disabled);
		}
	});

	function addLink() {
		const url = prompt('Enter URL:');
		if (url) {
			editor.chain().focus().setLink({ href: url }).run();
		}
	}

	async function uploadImage(event) {
		const file = event.target.files?.[0];
		if (!file) return;

		isUploading = true;
		const formData = new FormData();
		formData.append('image', file);

		try {
			const response = await fetch('/api/bulk-email-dashboard/upload-image', {
				method: 'POST',
				body: formData
			});

			const result = await response.json();

			if (response.ok && result.url) {
				editor.chain().focus().setImage({ src: result.url }).run();
			} else {
				alert('Failed to upload image');
			}
		} catch (err) {
			console.error('Upload error:', err);
			alert('Failed to upload image');
		} finally {
			isUploading = false;
			event.target.value = '';
		}
	}
</script>

<div class="tiptap-wrapper">
	<div class="toolbar">
		<button
			type="button"
			onclick={() => editor.chain().focus().toggleBold().run()}
			class:active={editor?.isActive('bold')}
		>
			<strong>B</strong>
		</button>
		<button
			type="button"
			onclick={() => editor.chain().focus().toggleItalic().run()}
			class:active={editor?.isActive('italic')}
		>
			<em>I</em>
		</button>
		<button
			type="button"
			onclick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
			class:active={editor?.isActive('heading')}
		>
			H2
		</button>
		<button type="button" onclick={addLink} class:active={editor?.isActive('link')}> Link </button>
		<label class="image-upload-btn">
			{isUploading ? 'Uploading...' : 'Image'}
			<input
				type="file"
				accept="image/*"
				onchange={uploadImage}
				disabled={isUploading}
				style="display: none;"
			/>
		</label>
	</div>
	<div bind:this={element} class="editor-content"></div>
</div>

<style>
	.tiptap-wrapper {
		display: flex;
		flex-direction: column;
		flex-grow: 1;
		border: 1px solid var(--stroke, #e0e0e0);
		border-radius: var(--xs, 8px);
		background-color: var(--bg-1, #fafafa);
		overflow: hidden;
	}

	.toolbar {
		display: flex;
		gap: 4px;
		padding: 8px;
		border-bottom: 1px solid var(--stroke, #e0e0e0);
		background-color: #fff;
	}

	.toolbar button,
	.toolbar .image-upload-btn {
		padding: 6px 12px;
		border: 1px solid var(--stroke, #e0e0e0);
		border-radius: 4px;
		background-color: #fff;
		cursor: pointer;
		font-size: 14px;
		transition: background-color 0.2s;
	}

	.toolbar button:hover,
	.toolbar .image-upload-btn:hover {
		background-color: var(--bg-2, #f5f5f5);
	}

	.toolbar button.active {
		background-color: var(--button, #161618);
		color: white;
	}

	.image-upload-btn {
		display: inline-block;
		cursor: pointer;
	}

	.editor-content {
		flex-grow: 1;
		overflow-y: auto;
		padding: 16px;
	}

	:global(.tiptap) {
		outline: none;
		min-height: 300px;
	}

	:global(.tiptap p) {
		margin: 0 0 12px 0;
	}

	:global(.tiptap h2) {
		font-size: 24px;
		margin: 16px 0 12px 0;
	}

	:global(.tiptap a) {
		color: #4a90e2;
		text-decoration: underline;
	}

	:global(.tiptap img) {
		max-width: 100%;
		height: auto;
		border-radius: 4px;
	}
</style>
