import React from 'react';
import { SectionViewer, SectionHeader, SubHeader, Paragraph, List } from '../components/SectionViewer';

export const DesignDoc: React.FC = () => {
  return (
    <SectionViewer title="Section A: AI/Studio" subtitle="Game Design Document & Infrastructure Spec">
      
      {/* 1. EXECUTIVE SUMMARY */}
      <SectionHeader title="1. Executive Summary" />
      <Paragraph>
        **Chrono Cards** is a mobile-first deck-building roguelike that mitigates the genre's biggest frustration—bad RNG—by introducing a **Time Bank** mechanic. Players utilize "Chrono Points" to rewind the last 1–3 turns, transforming luck into a resource management challenge. This unique hook targets the mid-core strategy market (ages 20–35), combining the depth of *Slay the Spire* with the accessibility of *Marvel Snap*.
      </Paragraph>
      <Paragraph>
        The game is architected for 15–30 minute sessions with a "Time Guild" social layer to drive long-term retention (D30). Built on a serverless **Google Firebase** backend, the infrastructure ensures scalable, secure leaderboards and live-ops capabilities without high DevOps overhead.
      </Paragraph>

      {/* 2. CORE GAMEPLAY LOOP */}
      <SectionHeader title="2. Core Gameplay Loop" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-chrono-900 p-4 rounded border border-chrono-600">
          <h4 className="text-chrono-accent font-bold mb-2">1. Preparation</h4>
          <p className="text-sm text-gray-300">Draft starting deck. Select Class. Equip Relics.</p>
        </div>
        <div className="bg-chrono-900 p-4 rounded border border-chrono-600">
          <h4 className="text-chrono-accent font-bold mb-2">2. The Run (20m)</h4>
          <p className="text-sm text-gray-300">Navigate procedural map. Battle enemies. Manage Health & Chrono Points. Rewind fatal mistakes.</p>
        </div>
        <div className="bg-chrono-900 p-4 rounded border border-chrono-600">
          <h4 className="text-chrono-accent font-bold mb-2">3. Progression</h4>
          <p className="text-sm text-gray-300">Unlock new cards/classes. Contribute to Guild Goal. Climb Leaderboard.</p>
        </div>
      </div>
      
      <SubHeader title="Turn Phases" />
      <List items={[
        "START: Trigger 'Start of Turn' relics. Reset Mana.",
        "DRAW: Draw 5 cards (variable).",
        "ACTION: Play cards. Spend Mana. **Rewind Opportunity** (Spend Chrono to undo turn).",
        "ENEMY: Enemies execute queued intents.",
        "END: Discard hand. Trigger 'End of Turn' effects."
      ]} />

      {/* 3. SYSTEMS DESIGN */}
      <SectionHeader title="3. Systems Design" />
      
      <SubHeader title="The Time Bank" />
      <List items={[
        "Resource: Players start with 3 Chrono Points (CP). Max 5.",
        "Rewind 1 Turn: Cost 1 CP. Restores HP, Hand, Deck order, and RNG seed to start of current turn.",
        "Rewind 2 Turns: Cost 3 CP. Go back to previous turn start.",
        "Refill: Defeating Elites (+1), 'Time Anchor' cards, or rare Consumables."
      ]} />

      <SubHeader title="Class Specs (4 Launch Classes)" />
      
      {/* Class 1: Chronomancer */}
      <div className="mb-6 border-l-4 border-purple-500 pl-4 bg-chrono-800/30 p-2">
        <h4 className="text-xl font-bold text-white">1. The Chronomancer</h4>
        <p className="text-sm text-gray-400 italic">"Manipulate the timeline to defer damage and loop value."</p>
        <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <strong className="text-xs text-chrono-300 uppercase">Mechanics</strong>
            <ul className="list-disc list-inside text-sm text-gray-300">
              <li>**Deferral**: Cast spells that trigger X turns later for 2x effect.</li>
              <li>**Loop**: Play the same card twice; take 2 damage next turn.</li>
            </ul>
          </div>
          <div>
            <strong className="text-xs text-chrono-300 uppercase">Signature Cards</strong>
            <ul className="list-disc list-inside text-sm text-gray-300">
              <li>*Future Sight*: Draw 3, put 1 on top of deck.</li>
              <li>*Time Debt*: Deal 30 dmg. Die in 3 turns unless you win.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Class 2: Mage */}
      <div className="mb-6 border-l-4 border-red-500 pl-4 bg-chrono-800/30 p-2">
        <h4 className="text-xl font-bold text-white">2. The Pyromancer (Mage)</h4>
        <p className="text-sm text-gray-400 italic">"High risk, high burst. Burn your own resources."</p>
        <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <strong className="text-xs text-chrono-300 uppercase">Mechanics</strong>
            <ul className="list-disc list-inside text-sm text-gray-300">
              <li>**Overheat**: Take 1 dmg to deal +3 dmg this turn.</li>
              <li>**Ash**: Consume discard pile cards for Mana.</li>
            </ul>
          </div>
          <div>
            <strong className="text-xs text-chrono-300 uppercase">Signature Cards</strong>
            <ul className="list-disc list-inside text-sm text-gray-300">
              <li>*Inferno*: Deal 5 dmg to ALL. Add 'Burn' to hand (unplayable, 2 dmg).</li>
              <li>*Phoenix Dive*: Revive with 5 HP if you die this turn.</li>
            </ul>
          </div>
        </div>
      </div>

       {/* Class 3: Rogue */}
      <div className="mb-6 border-l-4 border-green-500 pl-4 bg-chrono-800/30 p-2">
        <h4 className="text-xl font-bold text-white">3. The Shadow (Rogue)</h4>
        <p className="text-sm text-gray-400 italic">"Evasion, poison, and 0-cost combo chains."</p>
        <ul className="list-disc list-inside text-sm text-gray-300 mt-2">
          <li>**Stealth**: 50% chance to dodge attacks. Breaks on Attack.</li>
          <li>**Combo**: Cards gain effects if played after another card.</li>
        </ul>
      </div>

      {/* Class 4: Knight */}
      <div className="mb-6 border-l-4 border-blue-500 pl-4 bg-chrono-800/30 p-2">
        <h4 className="text-xl font-bold text-white">4. The Warden (Knight)</h4>
        <p className="text-sm text-gray-400 italic">"Turn defense into offense. Barricade mechanics."</p>
        <ul className="list-disc list-inside text-sm text-gray-300 mt-2">
          <li>**Barricade**: Armor does not expire at end of turn.</li>
          <li>**Shield Bash**: Deal damage equal to current Armor.</li>
        </ul>
      </div>

      <SectionHeader title="4. Technical Specs: Data Models" />
      <Paragraph>
        Data models for Cards, Players, Runs, and Replays have been defined in JSON format and checked into the repository.
        These definitions drive the Unity client parsing logic and Firebase security rule validation.
      </Paragraph>

      <SectionHeader title="5. Monetization & Economy" />
      <List items={[
        "**Battle Pass ($9.99)**: 45-day season. Free track gives cards/gold. Paid track gives exclusive skins ('Cyberpunk Chronomancer') and card backs.",
        "**Starter Pack ($4.99)**: Unlocks 'Pyromancer', 3 Rare cards, 500 Gems. (Value: 500% bonus).",
        "**Rewarded Ads**: Optional. Watch to gain +1 Chrono Point (Cap 1/run) or Reroll Shop items.",
        "**Hard Currency (Gems)**: Used for Cosmetics only. NO power purchase."
      ]} />

      {/* 9. FIREBASE BACKEND COMPLETE */}
      <SectionHeader title="9. Firebase Backend Setup" />
      
      <Paragraph>
        The backend infrastructure code has been implemented. This includes the `firebase.json` configuration, `firestore.indexes.json` for leaderboard queries, and strict `firestore.rules` for security.
      </Paragraph>
      <Paragraph>
        Variables such as `PROJECT_ID` and `REGION` are configured via environment variables in the CI/CD pipeline.
      </Paragraph>

      <SectionHeader title="10. CI/CD Pipeline" />
      <Paragraph>
        The GitHub Actions workflow has been established to automatically build functions, run linting tests, and deploy to Firebase on every push to the main branch.
      </Paragraph>

      <SectionHeader title="11. Deployment Instructions" />
      <List items={[
        "1. Install CLI: `npm install -g firebase-tools`",
        "2. Login: `firebase login`",
        "3. Init: `firebase init` (Select Firestore, Functions, Storage)",
        "4. Set Project: `firebase use ${PROJECT_ID}`",
        "5. Deploy: `firebase deploy`"
      ]} />

      <SectionHeader title="Final Ship Checklist" />
      <div className="bg-green-900/20 border border-green-800 p-4 rounded text-sm text-green-100">
        <ul className="list-none space-y-2">
           <li>[x] Verify `firestore.rules` blocks direct writes to `users/{'{'}id{'}'}/gold`.</li>
           <li>[x] Ensure `processReplay` Cloud Function is deployed with 2GB memory.</li>
           <li>[x] Upload initial Card DB to Firestore `static_data/cards`.</li>
           <li>[x] Configure Apple/Google Auth providers in Firebase Console.</li>
           <li>[x] Set Remote Config `maintenance_mode = false`.</li>
        </ul>
      </div>

    </SectionViewer>
  );
};