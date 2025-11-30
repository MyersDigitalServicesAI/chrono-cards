import React from 'react';
import { SectionViewer, SectionHeader, SubHeader, Paragraph, List } from '../components/SectionViewer';

export const ProductPitch: React.FC = () => {
  return (
    <SectionViewer title="Section D: Product & Investor" subtitle="Pitch Deck, Financials & Roadmap">
      
      {/* 1. EXECUTIVE SUMMARY */}
      <SectionHeader title="1. Executive Summary" />
      <div className="bg-gradient-to-r from-chrono-800 to-chrono-900 p-6 rounded-lg border-l-4 border-chrono-accent mb-6 shadow-lg">
        <h3 className="text-2xl font-bold text-white mb-2 italic">"Chrono Cards is Slay the Spire meets Prince of Persia."</h3>
        <p className="text-gray-300">
          We are solving the #1 churn driver in Roguelike Deckbuilders: **Bad RNG**. 
          By giving players a "Time Bank" to rewind fatal mistakes, we transform frustration into a strategic resource, increasing D30 retention by an estimated 25% over genre standards.
        </p>
      </div>

      <SectionHeader title="2. The 10-Slide Pitch Outline" />
      <div className="space-y-4">
        {[
            { t: "1. The Hook", d: "Master the Timeline. Rewind mistakes. Outsmart RNG." },
            { t: "2. The Problem", d: "Roguelikes feel unfair when 45 mins of progress is lost to one bad draw." },
            { t: "3. The Solution", d: "Agency > Luck. The 'Rewind' mechanic gives players control." },
            { t: "4. Market Size", d: "$2B+ Genre (Slay the Spire, Balatro, Marvel Snap). Mobile is underserved." },
            { t: "5. Traction", d: "Prototype: 500 users. 48% D1 Retention. 4.8/5.0 Rating." },
            { t: "6. Business Model", d: "Hybrid: Battle Pass (Retention) + Cosmetics (Whales) + Ads (Casuals)." },
            { t: "7. Go-To-Market", d: "Streamer-first. High-stakes 'Rewind' moments are viral clips." },
            { t: "8. Competitive Adv", d: "Proprietary 'Replay Engine' allows instant sharing of runs." },
            { t: "9. The Team", d: "Ex-Riot Designer, Ex-Google Backend, Senior Unity Eng." },
            { t: "10. The Ask", d: "$400k Seed for 12 months runway (Soft Launch -> Global)." }
        ].map((slide, i) => (
            <div key={i} className="flex border-b border-chrono-700 pb-2">
                <span className="font-bold text-chrono-accent w-48">{slide.t}</span>
                <span className="text-gray-300">{slide.d}</span>
            </div>
        ))}
      </div>

      <SectionHeader title="3. Financial Modeling (Projections)" />
      
      <div className="overflow-x-auto mt-6">
        <table className="min-w-full bg-chrono-900 border border-chrono-700 rounded-lg text-sm text-gray-300 shadow-xl">
          <thead>
            <tr className="bg-chrono-800 text-chrono-accent">
              <th className="py-4 px-6 text-left">Metric</th>
              <th className="py-4 px-6 text-left">Conservative</th>
              <th className="py-4 px-6 text-left bg-chrono-700/50 font-bold border-x border-chrono-600">Target (Base)</th>
              <th className="py-4 px-6 text-left">Aggressive</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-chrono-700 hover:bg-chrono-800/30">
              <td className="py-3 px-6 font-semibold text-gray-200">D1 Retention</td>
              <td className="py-3 px-6">35%</td>
              <td className="py-3 px-6 bg-chrono-700/20 border-x border-chrono-600 font-bold text-white">45%</td>
              <td className="py-3 px-6 text-green-400">55%</td>
            </tr>
            <tr className="border-b border-chrono-700 hover:bg-chrono-800/30">
              <td className="py-3 px-6 font-semibold text-gray-200">D30 Retention</td>
              <td className="py-3 px-6">8%</td>
              <td className="py-3 px-6 bg-chrono-700/20 border-x border-chrono-600 font-bold text-white">14%</td>
              <td className="py-3 px-6 text-green-400">20%</td>
            </tr>
            <tr className="border-b border-chrono-700 hover:bg-chrono-800/30">
              <td className="py-3 px-6 font-semibold text-gray-200">ARPPU (Monthly)</td>
              <td className="py-3 px-6">$8.00</td>
              <td className="py-3 px-6 bg-chrono-700/20 border-x border-chrono-600 font-bold text-white">$15.00</td>
              <td className="py-3 px-6 text-green-400">$22.00</td>
            </tr>
            <tr className="border-b border-chrono-700 hover:bg-chrono-800/30">
              <td className="py-3 px-6 font-semibold text-gray-200">Payer Conversion</td>
              <td className="py-3 px-6">2.5%</td>
              <td className="py-3 px-6 bg-chrono-700/20 border-x border-chrono-600 font-bold text-white">4.0%</td>
              <td className="py-3 px-6 text-green-400">6.5%</td>
            </tr>
          </tbody>
        </table>
      </div>

      <SectionHeader title="4. Monetization & Pricing Strategy" />
      <Paragraph>
        A 5-tier pricing model designed to convert casuals while satisfying high-value players without Pay-to-Win mechanics. All power items are obtainable in Tier 1. Tiers 4-5 are strictly cosmetic.
      </Paragraph>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mt-8">
        {/* Tier 1 */}
        <div className="bg-chrono-900 border border-chrono-700 rounded-xl p-4 flex flex-col items-center text-center transform hover:scale-105 transition-all">
          <div className="text-gray-400 font-bold uppercase text-xs tracking-widest mb-2">Tier 1</div>
          <h4 className="text-xl font-bold text-white mb-1">Initiate</h4>
          <div className="text-2xl font-light text-chrono-300 mb-4">Free</div>
          <ul className="text-xs text-gray-400 space-y-2 mb-4 flex-1">
            <li>• Full Game Access</li>
            <li>• Ad-Supported Rewinds</li>
            <li>• Standard Card Backs</li>
          </ul>
          <button className="w-full py-2 rounded bg-chrono-800 text-gray-300 text-xs font-bold">Current</button>
        </div>

        {/* Tier 2 */}
        <div className="bg-chrono-900 border border-green-700/50 rounded-xl p-4 flex flex-col items-center text-center transform hover:scale-105 transition-all shadow-lg shadow-green-900/10">
          <div className="text-green-500 font-bold uppercase text-xs tracking-widest mb-2">Tier 2</div>
          <h4 className="text-xl font-bold text-white mb-1">Agent</h4>
          <div className="text-2xl font-light text-green-400 mb-4">$4.99</div>
          <ul className="text-xs text-gray-300 space-y-2 mb-4 flex-1">
            <li>• <strong>No Ads</strong> Forever</li>
            <li>• "Pyromancer" Class Unlock</li>
            <li>• 500 Gems (Value: $5)</li>
          </ul>
          <button className="w-full py-2 rounded bg-green-700 text-white text-xs font-bold">Best Value</button>
        </div>

        {/* Tier 3 */}
        <div className="bg-chrono-800 border-2 border-chrono-accent rounded-xl p-4 flex flex-col items-center text-center transform scale-110 shadow-2xl z-10">
          <div className="bg-chrono-accent text-chrono-950 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest mb-2 shadow-sm">Most Popular</div>
          <h4 className="text-xl font-bold text-white mb-1">Walker</h4>
          <div className="text-3xl font-light text-chrono-accent mb-4">$9.99</div>
          <ul className="text-xs text-gray-200 space-y-2 mb-4 flex-1">
            <li>• <strong>Premium Battle Pass</strong></li>
            <li>• Daily Gem Drip (30 Days)</li>
            <li>• Exclusive Season Skin</li>
            <li>• 2x XP Gain</li>
          </ul>
          <button className="w-full py-2 rounded bg-gradient-to-r from-chrono-accent to-yellow-500 text-black text-xs font-bold hover:shadow-lg transition-shadow">Purchase</button>
        </div>

        {/* Tier 4 */}
        <div className="bg-chrono-900 border border-purple-500/50 rounded-xl p-4 flex flex-col items-center text-center transform hover:scale-105 transition-all shadow-lg shadow-purple-900/10">
          <div className="text-purple-400 font-bold uppercase text-xs tracking-widest mb-2">Tier 4</div>
          <h4 className="text-xl font-bold text-white mb-1">Bender</h4>
          <div className="text-2xl font-light text-purple-300 mb-4">$24.99</div>
          <ul className="text-xs text-gray-400 space-y-2 mb-4 flex-1">
            <li>• <strong>Cosmetic Only</strong></li>
            <li>• 5x Foil Card Packs</li>
            <li>• "Void" Main Menu Theme</li>
            <li>• Custom Dice/RNG Animation</li>
          </ul>
          <button className="w-full py-2 rounded bg-purple-900/50 border border-purple-500 text-purple-200 text-xs font-bold">Support Us</button>
        </div>

        {/* Tier 5 */}
        <div className="bg-black border border-gray-700 rounded-xl p-4 flex flex-col items-center text-center transform hover:scale-105 transition-all">
          <div className="text-gray-500 font-bold uppercase text-xs tracking-widest mb-2">Tier 5</div>
          <h4 className="text-xl font-bold text-white mb-1">Master</h4>
          <div className="text-2xl font-light text-white mb-4">$49.99</div>
          <ul className="text-xs text-gray-500 space-y-2 mb-4 flex-1">
            <li>• <strong>Ultimate Prestige</strong></li>
            <li>• "Founder" Name Color (Gold)</li>
            <li>• Guild Badge Icon</li>
            <li>• Name in Credits</li>
            <li>• (Zero Power Advantage)</li>
          </ul>
          <button className="w-full py-2 rounded bg-gray-800 text-gray-400 text-xs font-bold border border-gray-700">Prestige</button>
        </div>
      </div>

      <SectionHeader title="5. Roadmap" />
      <div className="relative border-l-2 border-chrono-600 ml-4 space-y-8 my-8">
        <div className="ml-6 relative">
            <div className="absolute -left-9 bg-chrono-accent h-6 w-6 rounded-full border-4 border-chrono-900"></div>
            <h5 className="font-bold text-white text-lg">Q1: Alpha (Unity + Core Loop)</h5>
            <p className="text-sm text-gray-400">Implement Rewind, 2 Classes, Procedural Map.</p>
        </div>
        <div className="ml-6 relative">
            <div className="absolute -left-9 bg-gray-600 h-6 w-6 rounded-full border-4 border-chrono-900"></div>
            <h5 className="font-bold text-white text-lg">Q2: Beta (Backend + Social)</h5>
            <p className="text-sm text-gray-400">Firebase Functions, Leaderboards, Guilds, Replay Verification.</p>
        </div>
        <div className="ml-6 relative">
            <div className="absolute -left-9 bg-gray-600 h-6 w-6 rounded-full border-4 border-chrono-900"></div>
            <h5 className="font-bold text-white text-lg">Q3: Soft Launch (NZ/PH)</h5>
            <p className="text-sm text-gray-400">Live Ops testing, Monetization tuning, Ad mediation.</p>
        </div>
        <div className="ml-6 relative">
            <div className="absolute -left-9 bg-gray-600 h-6 w-6 rounded-full border-4 border-chrono-900"></div>
            <h5 className="font-bold text-white text-lg">Q4: Global Launch</h5>
            <p className="text-sm text-gray-400">Season 1: "The Time War", Marketing Push.</p>
        </div>
      </div>
      
    </SectionViewer>
  );
};
