import React from 'react';
import { SectionViewer, SectionHeader, SubHeader, Paragraph, List } from '../components/SectionViewer';

export const BackendDev: React.FC = () => {
  return (
    <SectionViewer title="Section C: Backend Engineer" subtitle="Cloud Functions, Validation & Scalability">
      
      <SectionHeader title="1. Architecture: The 'Trusted Server' Model" />
      <Paragraph>
        The game client is "untrusted". We use **Optimistic UI** for gameplay but require **Server-Side Validation** for all rewards and leaderboard entries. 
        When a player completes a run, the client uploads a compressed JSON Replay Log. A Cloud Function downloads this log, simulates the run (verifying RNG seeds and card logic), and authorizes the rewards.
      </Paragraph>

      <SectionHeader title="2. Cloud Functions (Logic)" />
      
      <SubHeader title="Process Replay & Validate" />
      <Paragraph>
        The `finishRun` function is triggered via HTTP callable. It fetches the run metadata, downloads the replay log from Storage, and executes the `GameSimulator`.
        If the simulation result matches the client's reported score, rewards are granted. If not, the run is flagged for review.
      </Paragraph>

      <SubHeader title="Daily Guild Reset (Cron)" />
      <Paragraph>
        A scheduled function runs every 24 hours to reset Guild progress and archive daily contribution points.
      </Paragraph>

      <SectionHeader title="3. Security Rules (Storage)" />
      <Paragraph>
        Storage rules are configured to allow users to upload Replay Logs only to their specific paths. 
        Replay files are immutable once uploaded to prevent tampering during the validation process.
      </Paragraph>

      <SectionHeader title="4. Cost Optimization" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-chrono-900 p-4 rounded border border-chrono-700">
          <h5 className="font-bold text-gray-200">Firestore</h5>
          <p className="text-sm text-gray-400 mt-2">
            **Read Heavy**: Most reads are static (Cards). We cache these on client.
            <br/>
            **Write Optimization**: Game state is saved locally. Only 1 write per run Start, and 1 batch write per run End.
            <br/>
            **Est Cost (10k DAU)**: ~$50/month.
          </p>
        </div>
        <div className="bg-chrono-900 p-4 rounded border border-chrono-700">
          <h5 className="font-bold text-gray-200">Cloud Functions</h5>
          <p className="text-sm text-gray-400 mt-2">
            **Compute Intensive**: `finishRun` involves replay simulation.
            <br/>
            **Strategy**: Set min instances to 0. Use 2GB memory profile only for simulation function.
            <br/>
            **Est Cost**: ~$100/month (varies by run length).
          </p>
        </div>
      </div>

      <SectionHeader title="Ready to Ship Checklist" />
      <List items={[
        "✔ **Indexes**: Deployed `firestore.indexes.json` for Leaderboard queries.",
        "✔ **Secrets**: Added `API_KEY` and `SERVICE_ACCOUNT` to Github Actions secrets.",
        "✔ **App Check**: Enabled to prevent non-game traffic from hitting Cloud Functions.",
        "✔ **Cold Start**: Implemented 'warmup' cron for Cloud Functions during peak hours."
      ]} />

    </SectionViewer>
  );
};