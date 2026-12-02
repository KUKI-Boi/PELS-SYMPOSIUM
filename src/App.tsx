import { CheckCircle2, Calendar, MapPin, Award, ExternalLink } from 'lucide-react';
import { eventData } from './data/event';
import logoImg from './assets/logo.png';

function App() {
  return (
    <div className="min-h-screen w-full bg-background text-foreground flex flex-col justify-between relative grid-pattern overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[680px] h-[360px] bg-accent/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[420px] h-[420px] bg-[#ff840c]/10 blur-[140px] rounded-full pointer-events-none" />

      {/* Top Minimal Brand Bar */}
      <header className="relative z-10 w-full max-w-5xl mx-auto px-6 pt-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={logoImg}
            alt="SIA 2026 Logo"
            className="w-10 h-10 rounded-lg object-contain border border-light/10 shadow-[0_0_15px_rgba(255,132,12,0.2)]"
          />
          <div className="font-display font-bold leading-none">
            <span className="block text-base text-accent">SIA 2026</span>
            <span className="block text-[11px] text-muted font-mono tracking-widest mt-0.5">
              IEEE PELS &amp; IES
            </span>
          </div>
        </div>

        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Event Concluded</span>
        </span>
      </header>

      {/* Center Thank You Card */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-6 py-12">
        <div className="max-w-3xl w-full glass-panel border border-light/10 rounded-2xl p-8 sm:p-12 text-center shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent via-secondaryAccent to-[#ff840c]" />

          <p className="font-mono text-xs tracking-[0.2em] uppercase text-accent mb-4">
            {eventData.organizer.chapter} • {eventData.organizer.unit}
          </p>

          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            Thank You for Making <span className="text-accent">SIA 2026</span> a Success!
          </h1>

          <p className="text-muted text-sm sm:text-base font-light leading-relaxed max-w-2xl mx-auto mb-8">
            The <strong className="text-foreground">Symposium on Industrial Automation 2026</strong> has officially concluded.
            We extend our heartfelt gratitude to all participants, keynote speakers, faculty coordinators, student volunteers,
            and IEEE members for making these two days of hands-on learning in PLC, HMI, VFD, and IT-OT Node-RED integration truly memorable.
          </p>

          {/* Event Summary Pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-8 text-xs font-mono text-foreground/80">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface/80 border border-light/10">
              <Calendar className="w-3.5 h-3.5 text-accent" />
              {eventData.date}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface/80 border border-light/10">
              <MapPin className="w-3.5 h-3.5 text-[#ff840c]" />
              CHRIST (Deemed to be University), Kengeri Campus
            </span>
          </div>

          {/* Feedback / Certificate Reminder */}
          <div className="p-4 sm:p-5 rounded-xl bg-accent/5 border border-accent/20 max-w-xl mx-auto">
            <div className="flex items-center justify-center gap-2 text-xs font-mono uppercase tracking-wider text-accent mb-1.5">
              <Award className="w-4 h-4" />
              <span>Certificates &amp; Feedback</span>
            </div>
            <p className="text-xs sm:text-sm text-muted font-light mb-4">
              Still need to submit your attendee feedback for your IEEE Certificate of Participation?
            </p>
            <a
              href={eventData.forms.feedback}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-accent to-[#ff840c] text-white text-xs font-medium tracking-wide hover:brightness-110 transition-all shadow-lg"
            >
              <span>Open Feedback Form</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="relative z-10 w-full max-w-5xl mx-auto px-6 pb-8 pt-4 text-center border-t border-light/5">
        <p className="text-xs font-mono tracking-widest uppercase text-muted/70 mb-1">
          {eventData.motto}
        </p>
        <p className="text-xs text-muted/60">
          &copy; {new Date().getFullYear()} {eventData.organizer.department}
        </p>
      </footer>
    </div>
  );
}

export default App;
