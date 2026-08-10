'use client';

import React from 'react';
import { Mic, Square, Volume2 } from 'lucide-react';
import { useAudioRecorder } from '../../hooks/useAudioRecorder';

interface VoiceRecorderProps {
  onAudioRecorded: (audioUrl: string) => void;
}

export const VoiceRecorder: React.FC<VoiceRecorderProps> = ({ onAudioRecorded }) => {
  const { isRecording, audioUrl, recordingTime, startRecording, stopRecording } = useAudioRecorder();

  const handleStop = () => {
    stopRecording();
    if (audioUrl) {
      onAudioRecorded(audioUrl);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex items-center gap-3 bg-slate-100/80 border border-slate-200 p-1.5 rounded-xl">
      {!isRecording ? (
        <button
          onClick={startRecording}
          type="button"
          className="flex items-center gap-2 px-3.5 py-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-200 rounded-lg text-xs font-semibold transition-all shadow-2xs"
        >
          <Mic className="w-4 h-4 text-rose-500 animate-pulse" />
          <span>Ghi âm giọng nói</span>
        </button>
      ) : (
        <div className="flex items-center gap-3">
          <button
            onClick={handleStop}
            type="button"
            className="flex items-center gap-2 px-3 py-1.5 bg-rose-600 text-white hover:bg-rose-700 rounded-lg text-xs font-semibold transition-all shadow-md shadow-rose-500/30 animate-pulse"
          >
            <Square className="w-3.5 h-3.5 fill-current" />
            <span>Dừng ({formatTime(recordingTime)})</span>
          </button>

          {/* Audio Waveform Effect */}
          <div className="flex items-center gap-1 h-4 px-1">
            <span className="w-1 h-full bg-rose-500 rounded-full animate-wave" style={{ animationDelay: '0ms' }} />
            <span className="w-1 h-full bg-rose-500 rounded-full animate-wave" style={{ animationDelay: '150ms' }} />
            <span className="w-1 h-full bg-rose-500 rounded-full animate-wave" style={{ animationDelay: '300ms' }} />
            <span className="w-1 h-full bg-rose-500 rounded-full animate-wave" style={{ animationDelay: '450ms' }} />
          </div>
        </div>
      )}

      {audioUrl && !isRecording && (
        <div className="flex items-center gap-2 text-xs text-sky-700">
          <Volume2 className="w-4 h-4" />
          <audio src={audioUrl} controls className="h-6 w-36" />
        </div>
      )}
    </div>
  );
};
