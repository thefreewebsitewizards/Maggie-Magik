
import { useState } from 'react';
import Toast from './components/Toast';

const AboutContact = () => {
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null);

  return (
    <div className="relative flex min-h-screen flex-col bg-background-dark text-white font-display overflow-x-hidden">
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
      <main className="flex-grow">
        {/* Hero Section */}
        <div className="@container">
          <div className="flex flex-col gap-6 px-4 py-10 @[480px]:gap-8 @[480px]:px-10 @[480px]:py-20">
            <div className="w-full h-[400px] rounded-xl overflow-hidden relative group">
              <div className="absolute inset-0 bg-black/40 z-10"></div>
              <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" data-alt="Abstract artistic lighting on human silhouette in dark room" style={{ backgroundImage: 'url("/WhatsApp Image 2025-12-16 at 19.45.14.jpeg")' }}>
              </div>
              <div className="relative z-20 h-full flex flex-col justify-center items-center text-center px-4 max-w-4xl mx-auto">
                <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-6xl mb-6">
                  MagiK Maggie
                </h1>
                <h2 className="text-white/90 text-lg font-normal leading-relaxed max-w-2xl">
                  Welcome to my personal sanctuary. Here, I share the artistic, raw, and unfiltered sides of myself that you won't see anywhere else.
                </h2>
              </div>
            </div>
          </div>
        </div>

        {/* Bio Section */}
        <section className="px-4 py-16 md:px-40">
          <div className="max-w-6xl mx-auto text-center flex flex-col justify-center items-center">
            <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-6xl mb-8">
              Saint of San Diego Bio
            </h1>
            <div className="text-white/90 text-lg font-normal leading-relaxed space-y-6">
              <p className="font-medium text-2xl text-primary/90">
                Hello I am MagiK Maggie Jo, Smith No Mas, Diamante Morganite 💚
              </p>
              
              <p>
                A very proud 2nd generation native of San Diego, Healer & Spiritual Leader. Through my nonprofit <span className="font-bold text-white">Bee Amazing</span> I am an “international role model of what it means to bee amazing.”
              </p>
              
              <p>
                I believe that I am art in motion, a masterpiece in the making. This select members-only, online art gallery is my call of liberation for the Divine Feminine. In the name of Michelangelo, I pull back my veil and display my art, for no longer shall we be shackled by a shame handed to us by the church.
              </p>
              
              <div className="bg-surface-dark p-6 rounded-xl border border-white/5 my-8">
                <p className="mb-4">
                  Pope Julius the 2nd kicked off the “fig leaf campaign” by covering the “indecent” & “shameful” portions of the existing paint on the ceiling of the Sistine Chapel the year after Michelangelo‘s death in 1564. Approximately 80 years later, Pope Innocent the 10th went around chiseling off penises, defacing masterpieces with fig leaves by lesser artists.
                </p>
                <p>
                  Something the church understands very well is that when people feel shamed, it makes them easy to control. The worse they feel about themselves, the more they’re willing to pay for their salvation.
                </p>
              </div>

              <p>
                This is just one of the ways in which the church attempts to scare people into their pews & money out their pockets. They strip their faithful followers of control over their own eternal salvation with one hand, while doing the Devil's work with the other.
              </p>
              
              <p className="font-medium text-white">
                I will not be shamed into following a set of rules, put forth by a group of pedophiles & liars charging for salvation, claiming to be able to sell you something that they do not even possess themselves.
              </p>
              
              <div className="mt-12 pt-8 border-t border-white/10">
                <p className="mb-4 text-xl">
                  Thank you for joining me in my peaceful protest, as I stand for Life & Liberty.
                </p>
                <p className="text-3xl font-black text-primary tracking-wide animate-pulse">
                  FREE 🇵🇸 PALESTINE ❣️
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* Philosophy Section */}
        <section className="px-4 py-10 md:px-40">
          <div className="max-w-[960px] mx-auto">
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-4 text-center md:text-left">
                <h2 className="text-white text-[32px] font-bold leading-tight">
                  Our Philosophy
                </h2>
                <p className="text-text-muted text-base font-normal leading-normal max-w-[720px]">
                  We believe in privacy, exclusivity, and the unadulterated beauty of the human form. Our platform is designed for connoisseurs who appreciate the subtlety of shadow and the curve of light.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Card 1 */}
                <div className="flex flex-col gap-4 rounded-xl border border-border-dark bg-surface-dark p-6 transition-transform hover:-translate-y-1 duration-300">
                  <div className="text-white w-12 h-12 flex items-center justify-center rounded-full bg-white/5">
                    <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>filter_hdr</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-white text-xl font-bold leading-tight">Curated Art</h3>
                    <p className="text-text-muted text-sm font-normal leading-relaxed">Every image is hand-selected for its artistic merit, composition, and emotional resonance.</p>
                  </div>
                </div>
                {/* Card 2 */}
                <div className="flex flex-col gap-4 rounded-xl border border-border-dark bg-surface-dark p-6 transition-transform hover:-translate-y-1 duration-300">
                  <div className="text-white w-12 h-12 flex items-center justify-center rounded-full bg-white/5">
                    <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>lock</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-white text-xl font-bold leading-tight">Strict Privacy</h3>
                    <p className="text-text-muted text-sm font-normal leading-relaxed">Your data and viewing habits are protected with industry-leading security and discretion.</p>
                  </div>
                </div>
                {/* Card 3 */}
                <div className="flex flex-col gap-4 rounded-xl border border-border-dark bg-surface-dark p-6 transition-transform hover:-translate-y-1 duration-300">
                  <div className="text-white w-12 h-12 flex items-center justify-center rounded-full bg-white/5">
                    <span className="material-symbols-outlined" style={{ fontSize: '28px' }}>diamond</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h3 className="text-white text-xl font-bold leading-tight">Member Exclusive</h3>
                    <p className="text-text-muted text-sm font-normal leading-relaxed">Access is strictly limited to ensure a respectful and appreciative community of art lovers.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        {/* FAQ Section */}
        <section className="px-4 py-10 md:px-40 bg-background-dark">
          <div className="max-w-[800px] mx-auto">
            <h2 className="text-white text-[28px] font-bold leading-tight mb-8 text-center">Frequently Asked Questions</h2>
            <div className="flex flex-col gap-4">
              <details className="group rounded-lg bg-surface-dark border border-border-dark p-4 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer items-center justify-between gap-1.5 text-white font-medium">
                  <h3 className="text-lg">How does the membership work?</h3>
                  <span className="material-symbols-outlined transition duration-300 group-open:-rotate-180">expand_more</span>
                </summary>
                <p className="mt-4 leading-relaxed text-text-muted text-sm">
                  Membership grants you unlimited access to our entire gallery of curated collections. We offer monthly and annual plans, both of which can be cancelled at any time.
                </p>
              </details>
              <details className="group rounded-lg bg-surface-dark border border-border-dark p-4 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer items-center justify-between gap-1.5 text-white font-medium">
                  <h3 className="text-lg">Is my personal information secure?</h3>
                  <span className="material-symbols-outlined transition duration-300 group-open:-rotate-180">expand_more</span>
                </summary>
                <p className="mt-4 leading-relaxed text-text-muted text-sm">
                  Absolutely. We use bank-level encryption for all transactions and do not share your viewing history or personal details with any third parties. Discretion is our priority.
                </p>
              </details>
              <details className="group rounded-lg bg-surface-dark border border-border-dark p-4 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer items-center justify-between gap-1.5 text-white font-medium">
                  <h3 className="text-lg">Can I submit my own photography?</h3>
                  <span className="material-symbols-outlined transition duration-300 group-open:-rotate-180">expand_more</span>
                </summary>
                <p className="mt-4 leading-relaxed text-text-muted text-sm">
                  We are always looking for new talent. Please use the contact form below and select "Artist Submission" as the subject to receive our submission guidelines.
                </p>
              </details>
            </div>
          </div>
        </section>
        {/* Contact Section */}
        <section className="px-4 py-16 md:px-40">
          <div className="max-w-[960px] mx-auto">
            <div className="flex flex-col md:flex-row gap-12">
              {/* Left: Info */}
              <div className="flex flex-col gap-6 flex-1">
                <div className="flex flex-col gap-2">
                  <h2 className="text-white text-[32px] font-bold leading-tight">Get in Touch</h2>
                  <p className="text-text-muted text-base font-normal">
                    Have questions about membership, billing, or artist collaborations? Our concierge team is here to assist you with discretion.
                  </p>
                </div>
                <div className="flex flex-col gap-4 mt-4">
                  <div className="flex items-center gap-3 text-white">
                    <span className="material-symbols-outlined text-primary">mail</span>
                    <span className="font-medium">concierge@saintofsandiego.com</span>
                  </div>
                  <div className="flex items-center gap-3 text-white">
                    <span className="material-symbols-outlined text-primary">schedule</span>
                    <span className="font-medium">Mon-Fri, 9am - 6pm EST</span>
                  </div>
                </div>
                <div className="mt-auto p-4 bg-primary/10 rounded-lg border border-primary/20 flex gap-3 items-start">
                  <span className="material-symbols-outlined text-primary shrink-0">security</span>
                  <p className="text-xs text-text-muted">
                    Your inquiries are kept strictly confidential. We do not store message content longer than necessary to resolve your request.
                  </p>
                </div>
              </div>
              {/* Right: Form */}
              <div className="flex-1 bg-surface-dark rounded-xl p-6 md:p-8 border border-border-dark shadow-sm">
                <form className="flex flex-col gap-4" onSubmit={(e) => {
                  e.preventDefault();
                  setToast({ message: "Thank you for your message. We will be in touch shortly.", type: 'success' });
                  (e.target as HTMLFormElement).reset();
                }}>
                  <div className="flex flex-col gap-1">
                    <label className="text-white text-sm font-bold">Name</label>
                    <input className="w-full rounded-lg bg-input-bg border border-border-dark px-4 py-3 text-white placeholder:text-text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-sm" placeholder="Your name" type="text" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-white text-sm font-bold">Email</label>
                    <input className="w-full rounded-lg bg-input-bg border border-border-dark px-4 py-3 text-white placeholder:text-text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-sm" placeholder="you@example.com" type="email" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-white text-sm font-bold">Subject</label>
                    <div className="relative">
                      <select className="w-full appearance-none rounded-lg bg-input-bg border border-border-dark px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-sm">
                        <option>Membership Support</option>
                        <option>Billing Inquiry</option>
                        <option>Artist Submission</option>
                        <option>Other</option>
                      </select>
                      <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-text-muted">expand_more</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-white text-sm font-bold">Message</label>
                    <textarea className="w-full resize-none rounded-lg bg-input-bg border border-border-dark px-4 py-3 text-white placeholder:text-text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all text-sm" placeholder="How can we help you?" rows={4}></textarea>
                  </div>
                  <button className="mt-2 w-full cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-primary/90 transition-all shadow-lg shadow-primary/20" type="submit">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AboutContact;
