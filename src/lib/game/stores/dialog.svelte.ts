// Store dialoghi: usa le runes di Svelte 5.
// Tieni la logica di stato qui, i componenti la leggono reattivamente.

type DialogState =
	| { kind: 'closed' }
	| { kind: 'open'; speaker: string; text: string; loading: boolean };

function createDialogStore() {
	let state = $state<DialogState>({ kind: 'closed' });

	return {
		get value() {
			return state;
		},
		open(speaker: string, text: string) {
			state = { kind: 'open', speaker, text, loading: false };
		},
		setLoading(speaker: string) {
			state = { kind: 'open', speaker, text: '', loading: true };
		},
		setText(text: string) {
			if (state.kind === 'open') state = { ...state, text, loading: false };
		},
		close() {
			state = { kind: 'closed' };
		}
	};
}

export const dialogStore = createDialogStore();
