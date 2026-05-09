// Wrapper per Chrome Built-in AI (Prompt API / LanguageModel)
// Stato a maggio 2026: origin trial Chrome 138+ desktop, dietro flag.
// Docs: https://developer.chrome.com/docs/ai/prompt-api

declare global {
	const LanguageModel:
		| {
				availability(options?: {
					languages?: string[];
				}): Promise<'unavailable' | 'downloadable' | 'downloading' | 'available'>;
				create(options?: {
					systemPrompt?: string;
					temperature?: number;
					topK?: number;
					monitor?: (m: EventTarget) => void;
				}): Promise<AISession>;
		  }
		| undefined;

	interface AISession {
		prompt(input: string): Promise<string>;
		promptStreaming(input: string): AsyncIterable<string>;
		destroy(): void;
	}
}

export type AIStatus =
	| { kind: 'unsupported'; reason: string }
	| { kind: 'downloadable' }
	| { kind: 'downloading'; progress: number }
	| { kind: 'available' };

export async function checkAIStatus(): Promise<AIStatus> {
	if (typeof LanguageModel === 'undefined') {
		return {
			kind: 'unsupported',
			reason:
				'Questa demo richiede Chrome 138+ desktop con la Prompt API attiva (chrome://flags).'
		};
	}
	try {
		const availability = await LanguageModel.availability();
		if (availability === 'unavailable') {
			return { kind: 'unsupported', reason: 'Modello non disponibile su questo dispositivo.' };
		}
		if (availability === 'downloadable') return { kind: 'downloadable' };
		if (availability === 'downloading') return { kind: 'downloading', progress: 0 };
		return { kind: 'available' };
	} catch (e) {
		return { kind: 'unsupported', reason: String(e) };
	}
}

export async function createNPCSession(systemPrompt: string): Promise<AISession | null> {
	if (typeof LanguageModel === 'undefined') return null;
	const availability = await LanguageModel.availability();
	if (availability === 'unavailable') return null;

	return LanguageModel.create({
		systemPrompt,
		temperature: 0.8,
		topK: 5,
		monitor(m) {
			m.addEventListener('downloadprogress', (e: Event) => {
				const { loaded } = e as Event & { loaded: number };
				console.log(`[chrome-ai] download progress: ${(loaded * 100).toFixed(0)}%`);
			});
		}
	});
}
