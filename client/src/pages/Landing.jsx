import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="min-h-screen bg-[#F4F7F4] text-slate-800 font-sans selection:bg-emerald-200">
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 text-emerald-800 font-bold text-xl">
            EverGreen
          </div>
          <div className="hidden md:flex gap-6 text-sm text-slate-500 font-medium">
            <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
            <a href="#pricing" className="hover:text-slate-900 transition-colors">Pricing</a>
          </div>
        </div>
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link to="/login" className="text-slate-600 hover:text-slate-900 transition-colors">Login</Link>
          <Link to="/register" className="bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-2.5 rounded-md transition-colors">
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-24 flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1 space-y-8">
          <h1 className="text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-slate-900">
            Master Your Routine, <br />
            <span className="text-emerald-700">Grow Your Life.</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
            Simple, binary habit tracking designed to help you build lasting discipline without the clutter. Keep the streak alive.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/register" className="bg-emerald-700 hover:bg-emerald-800 text-white px-6 py-3 rounded-md font-medium transition-colors flex items-center gap-2">
              START YOUR JOURNEY &rarr;
            </Link>
            <button className="px-6 py-3 rounded-md font-medium text-slate-700 border border-slate-300 hover:bg-slate-50 transition-colors">
              VIEW DEMO
            </button>
          </div>
          <div className="flex items-center gap-3 pt-4 text-sm text-slate-500">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-emerald-100 border-2 border-white flex items-center justify-center text-emerald-700 font-bold text-xs">+10k</div>
            </div>
            <p>Join 10,000+ disciplined users.</p>
          </div>
        </div>

        {/* Hero Graphic */}
        <div className="flex-1 w-full max-w-md bg-white border border-slate-200 rounded-xl p-6 shadow-xl shadow-emerald-900/5">
          <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-4">
            <h3 className="font-semibold text-slate-800">Today</h3>
            <span className="text-xs text-slate-400">Tuesday, Oct 24</span>
          </div>
          <div className="space-y-3">
            {/* Mock Habit 1 */}
            <div className="flex items-center justify-between p-3 bg-emerald-50/50 border border-emerald-100 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded flex items-center justify-center bg-emerald-600 text-white text-xs">✓</div>
                <span className="text-sm font-medium text-slate-700">Morning Meditation</span>
              </div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((i) => <div key={i} className="w-1.5 h-4 bg-emerald-500 rounded-full" />)}
              </div>
            </div>
            {/* Mock Habit 2 */}
            <div className="flex items-center justify-between p-3 border border-slate-100 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded border border-slate-300"></div>
                <span className="text-sm font-medium text-slate-500">Read 20 Pages</span>
              </div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((i) => <div key={i} className="w-1.5 h-4 bg-slate-200 rounded-full" />)}
              </div>
            </div>
            {/* Mock Habit 3 */}
            <div className="flex items-center justify-between p-3 bg-emerald-50/50 border border-emerald-100 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded flex items-center justify-center bg-emerald-600 text-white text-xs">✓</div>
                <span className="text-sm font-medium text-slate-700">Deep Work Block</span>
              </div>
              <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((i) => <div key={i} className="w-1.5 h-4 bg-emerald-500 rounded-full" />)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white border-y border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-100 text-center">
          <div>
            <h4 className="text-3xl font-bold text-emerald-700 mb-1">500k+</h4>
            <p className="text-xs tracking-widest uppercase text-slate-400 font-semibold">Habits Tracked</p>
          </div>
          <div>
            <h4 className="text-3xl font-bold text-emerald-700 mb-1">98%</h4>
            <p className="text-xs tracking-widest uppercase text-slate-400 font-semibold">Consistency</p>
          </div>
          <div>
            <h4 className="text-3xl font-bold text-emerald-700 mb-1">10k+</h4>
            <p className="text-xs tracking-widest uppercase text-slate-400 font-semibold">Active Users</p>
          </div>
          <div>
            <h4 className="text-3xl font-bold text-emerald-700 mb-1">4.9</h4>
            <p className="text-xs tracking-widest uppercase text-slate-400 font-semibold">User Rating</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Designed for Discipline</h2>
          <p className="text-slate-500">We stripped away everything that distracts you from your goal. What's left is a powerful engine for personal growth.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white border border-slate-200 p-8 rounded-xl hover:shadow-lg hover:border-emerald-200 transition-all">
            <div className="w-10 h-10 bg-emerald-50 text-emerald-700 rounded-lg flex items-center justify-center mb-6">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Binary Progress</h3>
            <p className="text-slate-500 text-sm leading-relaxed">No partials. No "almosts". Either you completed your habit today, or you didn't. This binary approach forces clarity and builds true discipline.</p>
          </div>
          
          {/* Card 2 */}
          <div className="bg-white border border-slate-200 p-8 rounded-xl hover:shadow-lg hover:border-emerald-200 transition-all">
            <div className="w-10 h-10 bg-emerald-50 text-emerald-700 rounded-lg flex items-center justify-center mb-6">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Historical Insight</h3>
            <p className="text-slate-500 text-sm leading-relaxed">Forgot to log yesterday? Retroactively log your progress to ensure your streaks accurately reflect your effort.</p>
          </div>

          {/* Card 3 */}
          <div className="bg-white border border-slate-200 p-8 rounded-xl hover:shadow-lg hover:border-emerald-200 transition-all lg:col-span-1 md:col-span-2">
            <div className="w-10 h-10 bg-emerald-50 text-emerald-700 rounded-lg flex items-center justify-center mb-6">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Data is your Mirror</h3>
            <p className="text-slate-500 text-sm leading-relaxed">Visualize your consistency over months and years. Your daily binary inputs compound into an undeniable visual record of who you are becoming.</p>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="bg-[#EAEFEA] py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <svg className="w-12 h-12 mx-auto text-emerald-300 mb-8" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" /></svg>
          <h2 className="text-2xl md:text-3xl font-medium text-slate-900 leading-snug mb-10">
            "Other habit trackers turned into their own chore. EverGreen is just... there. A simple yes or no. It's the only tool that actually helped me build a 100-day meditation streak."
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 bg-white rounded-full shadow-sm"></div>
            <div className="text-left">
              <p className="font-bold text-slate-900 text-sm">Sarah Jenkins</p>
              <p className="text-xs text-slate-500">Product Designer & Writer</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-12 md:p-20">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Ready to build your first streak?</h2>
          <p className="text-slate-600 mb-8">Stop breaking promises to yourself. Start tracking today.</p>
          <Link to="/register" className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white px-8 py-4 rounded-md font-medium transition-colors shadow-lg shadow-emerald-900/20">
            GET STARTED FOR FREE 
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-emerald-800 font-bold">
            EverGreen <span className="text-slate-400 font-normal text-sm ml-4">© 2026 EverGreen Habit Tracker. Built for disciplined growth.</span>
          </div>
          <div className="flex gap-6 text-xs font-medium text-slate-400">
            <a href="#" className="hover:text-slate-700">Privacy Policy</a>
            <a href="#" className="hover:text-slate-700">Terms of Service</a>
            <a href="#" className="hover:text-slate-700">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;