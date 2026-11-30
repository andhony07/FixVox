import { VoiceLanguage } from '../types';

interface IWindow extends Window {
  webkitSpeechRecognition?: any;
  SpeechRecognition?: any;
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const win = window as unknown as IWindow;
  return !!(win.SpeechRecognition || win.webkitSpeechRecognition);
}

export function isSpeechSynthesisSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

export interface SpeechRecognitionCallbacks {
  onStart: () => void;
  onResult: (transcript: string, isFinal: boolean) => void;
  onError: (errorType: string, message: string) => void;
  onEnd: () => void;
}

export class FixVoxSpeechRecognizer {
  private recognition: any = null;
  private isListening = false;
  private currentLanguage: VoiceLanguage = 'en-IN';

  constructor(lang: VoiceLanguage = 'en-IN') {
    this.currentLanguage = lang;
    this.initRecognition();
  }

  public setLanguage(lang: VoiceLanguage) {
    this.currentLanguage = lang;
    if (this.recognition) {
      this.recognition.lang = lang;
    }
  }

  private initRecognition() {
    if (!isSpeechRecognitionSupported()) return;

    const win = window as unknown as IWindow;
    const SpeechRecognitionClass = win.SpeechRecognition || win.webkitSpeechRecognition;

    try {
      this.recognition = new SpeechRecognitionClass();
      this.recognition.continuous = false;
      this.recognition.interimResults = true;
      this.recognition.maxAlternatives = 1;
      this.recognition.lang = this.currentLanguage;
    } catch (e) {
      console.error('Failed to initialize SpeechRecognition instance:', e);
    }
  }

  public startListening(callbacks: SpeechRecognitionCallbacks): boolean {
    if (!this.recognition) {
      this.initRecognition();
    }

    if (!this.recognition) {
      callbacks.onError('unsupported', 'Web Speech Recognition is not supported on this browser. Please use keyboard text input.');
      return false;
    }

    if (this.isListening) {
      this.stopListening();
    }

    this.recognition.lang = this.currentLanguage;

    this.recognition.onstart = () => {
      this.isListening = true;
      callbacks.onStart();
    };

    this.recognition.onresult = (event: any) => {
      let interimTranscript = '';
      let finalTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const item = event.results[i];
        if (item.isFinal) {
          finalTranscript += item[0].transcript;
        } else {
          interimTranscript += item[0].transcript;
        }
      }

      if (finalTranscript) {
        callbacks.onResult(finalTranscript.trim(), true);
      } else if (interimTranscript) {
        callbacks.onResult(interimTranscript.trim(), false);
      }
    };

    this.recognition.onerror = (event: any) => {
      this.isListening = false;
      const error = event.error;

      if (error === 'not-allowed' || error === 'permission-denied') {
        callbacks.onError(
          'permission-denied',
          'Microphone permission was denied. Please allow microphone access in your browser address bar to use voice recognition, or use the text input below.'
        );
      } else if (error === 'no-speech') {
        callbacks.onError(
          'no-speech',
          'No speech was detected. Please click the microphone button again and describe the appliance problem clearly.'
        );
      } else if (error === 'audio-capture') {
        callbacks.onError(
          'audio-capture',
          'No microphone hardware was detected. Please ensure your microphone is plugged in, or use text search.'
        );
      } else if (error === 'network') {
        callbacks.onError(
          'network',
          'Speech recognition network service error. You can continue using direct text search.'
        );
      } else {
        callbacks.onError('general', `Voice error (${error}). You can edit or type your problem below.`);
      }
    };

    this.recognition.onend = () => {
      this.isListening = false;
      callbacks.onEnd();
    };

    try {
      this.recognition.start();
      return true;
    } catch (err: any) {
      this.isListening = false;
      callbacks.onError('start-failed', 'Could not activate microphone. Please try again or type your query.');
      return false;
    }
  }

  public stopListening() {
    if (this.recognition && this.isListening) {
      try {
        this.recognition.stop();
      } catch {
        // ignore
      }
      this.isListening = false;
    }
  }

  public abortListening() {
    if (this.recognition) {
      try {
        this.recognition.abort();
      } catch {
        // ignore
      }
      this.isListening = false;
    }
  }
}

export function speakText(text: string, language: VoiceLanguage = 'en-IN'): Promise<void> {
  return new Promise((resolve) => {
    if (!isSpeechSynthesisSupported()) {
      resolve();
      return;
    }

    try {
      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'ta-IN' ? 'ta-IN' : 'en-IN';
      utterance.rate = 0.95;
      utterance.pitch = 1.0;

      const voices = window.speechSynthesis.getVoices();
      if (voices && voices.length > 0) {
        const exactMatch = voices.find((v) => v.lang === utterance.lang || v.lang.startsWith(language.split('-')[0]));
        if (exactMatch) {
          utterance.voice = exactMatch;
        }
      }

      utterance.onend = () => resolve();
      utterance.onerror = (e) => {
        console.warn('SpeechSynthesis error:', e);
        resolve();
      };

      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.warn('SpeechSynthesis failed:', err);
      resolve();
    }
  });
}

export function stopSpeaking() {
  if (isSpeechSynthesisSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}
