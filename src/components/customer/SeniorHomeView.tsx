import React, { useState } from 'react';
import {
  Zap,
  Wrench,
  Wind,
  PhoneCall,
  Mic,
  ArrowRight,
  Glasses
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const SeniorHomeView: React.FC = () => {
  const {
    setSelectedSkillForBooking,
    setIsReportModalOpen,
    setSeniorMode,
    activeBooking,
    setCurrentCustomerTab
  } = useApp();

  const [isListeningVoice, setIsListeningVoice] = useState(false);
  const [voiceSpokenText, setVoiceSpokenText] = useState('');
  const [callDeskNotice, setCallDeskNotice] = useState(false);

  const handleVoiceAssist = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.lang = 'en-IN';
        setIsListeningVoice(true);
        setVoiceSpokenText('Listening... Speak your appliance or household problem');
        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setVoiceSpokenText(`Captured: "${transcript}"`);
          setIsListeningVoice(false);
          const lower = transcript.toLowerCase();
          if (lower.includes('fan') || lower.includes('light') || lower.includes('switch') || lower.includes('wire')) {
            setSelectedSkillForBooking({ categoryId: 'electrical', skillId: 'fan_repair' });
          } else if (lower.includes('pipe') || lower.includes('water') || lower.includes('leak') || lower.includes('tap')) {
            setSelectedSkillForBooking({ categoryId: 'plumbing', skillId: 'tap_leakage' });
          } else if (lower.includes('ac') || lower.includes('cool') || lower.includes('air')) {
            setSelectedSkillForBooking({ categoryId: 'ac_service', skillId: 'ac_cooling' });
          } else {
            setSelectedSkillForBooking({ categoryId: 'electrical', skillId: 'fan_repair' });
          }
          setIsReportModalOpen(true);
        };
        recognition.onerror = () => {
          setIsListeningVoice(false);
          setVoiceSpokenText('Opening fan repair service...');
          setTimeout(() => {
            setSelectedSkillForBooking({ categoryId: 'electrical', skillId: 'fan_repair' });
            setIsReportModalOpen(true);
          }, 800);
        };
        recognition.start();
        return;
      } catch {
        // Fallback below
      }
    }

    setIsListeningVoice(true);
    setVoiceSpokenText('Listening for repair request...');
    setTimeout(() => {
      setIsListeningVoice(false);
      setVoiceSpokenText('Request identified: Ceiling Fan Inspection');
      setSelectedSkillForBooking({
        categoryId: 'electrical',
        skillId: 'fan_repair'
      });
      setIsReportModalOpen(true);
    }, 1200);
  };

  const handleSeniorDirectBook = (categoryId: string, skillId: string) => {
    setSelectedSkillForBooking({ categoryId, skillId });
    setIsReportModalOpen(true);
  };

  return (
    <div className="space-y-8 max-w-3xl mx-auto py-4 text-slate-900">
      {/* Friendly Senior Mode Banner */}
      <div className="p-6 bg-amber-50 rounded-3xl border-2 border-amber-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-white border border-amber-300 flex items-center justify-center text-amber-700 shrink-0">
            <Glasses className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              Senior Citizens Mode Active
            </h2>
            <p className="text-base text-slate-700 font-medium mt-0.5">
              Large readable text · Simple buttons · Voice help
            </p>
          </div>
        </div>

        <button
          onClick={() => setSeniorMode(false)}
          className="min-h-[50px] px-5 py-2.5 bg-white border-2 border-slate-300 rounded-2xl text-base font-bold text-slate-900 hover:bg-slate-50 transition-colors cursor-pointer"
        >
          Exit Senior Mode
        </button>
      </div>

      {/* Voice Booking Assistance Button */}
      <div className="p-6 bg-white rounded-3xl border-2 border-emerald-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-extrabold text-slate-900">Voice Help Assistant</h3>
            <p className="text-base text-slate-600 mt-1">
              Tap the green button and speak in Hindi, Marathi, or English
            </p>
          </div>
          <button
            onClick={handleVoiceAssist}
            aria-label="Start Voice Assistant"
            className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-colors shrink-0 cursor-pointer ${
              isListeningVoice
                ? 'bg-rose-600 animate-pulse text-white'
                : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm'
            }`}
          >
            <Mic className="w-8 h-8" />
          </button>
        </div>

        {voiceSpokenText && (
          <div className="p-4 bg-emerald-50 rounded-2xl text-base font-semibold text-emerald-900 border border-emerald-200">
            {voiceSpokenText}
          </div>
        )}
      </div>

      {/* 4 Large Essential Emergency/Fix Cards */}
      <div className="space-y-4">
        <h3 className="text-xl font-extrabold text-slate-900">
          What do you need help with?
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => handleSeniorDirectBook('electrical', 'fan_repair')}
            className="p-6 rounded-3xl bg-white border-2 border-slate-300 hover:border-emerald-600 text-left transition-colors flex flex-col justify-between min-h-[156px] cursor-pointer group"
          >
            <div className="flex justify-between items-start">
              <div className="w-13 h-13 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                <Zap className="w-7 h-7" />
              </div>
              <span className="text-lg font-extrabold text-emerald-700 tabular-nums">₹99</span>
            </div>
            <div className="mt-4">
              <h4 className="text-xl font-extrabold text-slate-900 group-hover:text-emerald-700">Fan or Light Problem</h4>
              <p className="text-base text-slate-600 mt-1">Ceiling fan slow, switch, or wiring issue</p>
            </div>
          </button>

          <button
            onClick={() => handleSeniorDirectBook('plumbing', 'tap_leakage')}
            className="p-6 rounded-3xl bg-white border-2 border-slate-300 hover:border-emerald-600 text-left transition-colors flex flex-col justify-between min-h-[156px] cursor-pointer group"
          >
            <div className="flex justify-between items-start">
              <div className="w-13 h-13 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                <Wrench className="w-7 h-7" />
              </div>
              <span className="text-lg font-extrabold text-emerald-700 tabular-nums">₹99</span>
            </div>
            <div className="mt-4">
              <h4 className="text-xl font-extrabold text-slate-900 group-hover:text-emerald-700">Water Leak or Tap Drip</h4>
              <p className="text-base text-slate-600 mt-1">Leaking tap, blocked sink, or flush repair</p>
            </div>
          </button>

          <button
            onClick={() => handleSeniorDirectBook('ac_service', 'ac_cooling')}
            className="p-6 rounded-3xl bg-white border-2 border-slate-300 hover:border-emerald-600 text-left transition-colors flex flex-col justify-between min-h-[156px] cursor-pointer group"
          >
            <div className="flex justify-between items-start">
              <div className="w-13 h-13 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                <Wind className="w-7 h-7" />
              </div>
              <span className="text-lg font-extrabold text-emerald-700 tabular-nums">₹99</span>
            </div>
            <div className="mt-4">
              <h4 className="text-xl font-extrabold text-slate-900 group-hover:text-emerald-700">AC or Fridge Cooling</h4>
              <p className="text-base text-slate-600 mt-1">AC not cooling room, or refrigerator warm</p>
            </div>
          </button>

          <button
            onClick={() => setCallDeskNotice(true)}
            className="p-6 rounded-3xl bg-white border-2 border-slate-300 hover:border-emerald-600 text-left transition-colors flex flex-col justify-between min-h-[156px] cursor-pointer group"
          >
            <div className="w-13 h-13 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
              <PhoneCall className="w-7 h-7" />
            </div>
            <div className="mt-4">
              <h4 className="text-xl font-extrabold text-slate-900 group-hover:text-emerald-700">Direct Phone Support</h4>
              <p className="text-base text-slate-600 mt-1">Talk to our Rendal City helpline (1800-419-7800)</p>
            </div>
          </button>
        </div>

        {callDeskNotice && (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-base font-semibold text-emerald-900 flex items-center justify-between gap-3">
            <span>Toll-Free Senior Helpline: 1800-419-7800 (Available 7 AM – 10 PM daily)</span>
            <button
              onClick={() => setCallDeskNotice(false)}
              className="px-3 py-1.5 bg-white border border-emerald-300 rounded-xl text-sm font-bold text-emerald-800 cursor-pointer"
            >
              OK
            </button>
          </div>
        )}
      </div>

      {/* Active Service Status (Large Display) */}
      {activeBooking && !['completed', 'cancelled'].includes(activeBooking.status) && (
        <div className="p-6 bg-white rounded-3xl border-2 border-emerald-300 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className="w-3.5 h-3.5 rounded-full bg-emerald-600 animate-ping" />
              <h4 className="text-xl font-extrabold text-slate-900">Technician is Assigned</h4>
            </div>
            <span className="text-base font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3.5 py-1 rounded-xl capitalize">
              {activeBooking.status.replace('_', ' ')}
            </span>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl text-base text-slate-700 border border-slate-200 space-y-1">
            <p><strong className="text-slate-900">Professional:</strong> {activeBooking.professional?.name || 'Assigned Technician'}</p>
            <p><strong className="text-slate-900">Service:</strong> {activeBooking.categoryName} ({activeBooking.skillName})</p>
            <p><strong className="text-slate-900">ETA:</strong> ~{activeBooking.professional?.etaMinutes || 12} Minutes away</p>
          </div>

          <button
            onClick={() => setCurrentCustomerTab('bookings')}
            className="w-full min-h-[54px] bg-emerald-600 text-white font-bold text-lg rounded-2xl hover:bg-emerald-700 flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <span>Open Large Live Tracking Map</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
};
