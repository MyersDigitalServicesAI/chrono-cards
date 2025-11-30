import React from 'react';
import { SectionViewer, SectionHeader, SubHeader, Paragraph, List } from '../components/SectionViewer';

export const UnityDev: React.FC = () => {
  return (
    <SectionViewer title="Section B: Unity Developer" subtitle="Architecture, C# Patterns & Optimization">
      
      <SectionHeader title="1. Unity Project Architecture" />
      <Paragraph>
        We utilize a **Service Locator** pattern (App.Core) combined with **Dependency Injection** for managers. 
        Game logic is strictly separated from View logic to allow for deterministic Replay validation on the backend.
      </Paragraph>

      <div className="bg-chrono-900 p-4 rounded mb-6 border border-chrono-700">
        <h4 className="text-chrono-accent font-mono mb-2">Folder Structure</h4>
        <pre className="text-xs text-gray-400 font-mono">
          Assets/
          ├── _Game/
          │   ├── Audio/
          │   ├── Config/ (ScriptableObjects: Cards, Enemies, Relics)
          │   ├── Scripts/
          │   │   ├── Core/ (App entry, ServiceLocator)
          │   │   ├── Systems/ (TurnManager, RewindManager, DeckBuilder)
          │   │   ├── Gameplay/ (Card, Player, Enemy)
          │   │   ├── UI/
          │   └── ...
        </pre>
      </div>

      <SectionHeader title="2. The Turn Manager (State Machine)" />
      <Paragraph>
        The heart of the game. It manages phases and broadcasts events (Start, Draw, Action, Enemy, End).
        The system uses a strict State Machine pattern to ensure phase transitions are atomic and reversible.
      </Paragraph>

      <SectionHeader title="3. Rewind Manager (Core Mechanic)" />
      <Paragraph>
        The `RewindManager` maintains a stack of `GameState` structs. It must serialize deeply to ensure exact restoration of RNG seeds.
        When a player spends Chrono Points, we pop the stack and restore Health, Hand, Draw Pile order, and Random State.
      </Paragraph>

      <SectionHeader title="4. Card System & Scriptable Objects" />
      <Paragraph>
        Cards are defined as `ScriptableObjects` containing dynamic effect lists. 
        This data-driven approach allows designers to create new card logic without code changes.
      </Paragraph>

      <SectionHeader title="5. Mobile Optimization" />
      <List items={[
        "**Asset Bundles**: Use Addressables for Cards/Art. Initial download < 100MB.",
        "**Shaders**: Use custom Unlit or simple VertexLit shaders for characters. Avoid Standard Shader.",
        "**Physics**: Disable Auto-Simulation. We don't use physics for card games.",
        "**Frame Rate**: Cap at 60fps in Battle, 30fps in Map/Menus to save battery.",
        "**Resolution**: Canvas Scaler set to 'Scale With Screen Size' (Reference: 1920x1080)."
      ]} />

      <SectionHeader title="6. Firebase Integration (Unity SDK)" />
      <Paragraph>
        The Unity client integrates the Firebase SDK for Auth, Firestore, and Storage.
        Replays are uploaded as JSON blobs to Firebase Storage upon run completion for validation.
      </Paragraph>

      <SectionHeader title="Final Dev Checklist" />
      <div className="bg-yellow-900/20 border border-yellow-800 p-4 rounded text-sm text-yellow-100">
        <ul className="list-disc list-inside space-y-1">
           <li>Ensure `Random.state` is serialized in `GameState` struct.</li>
           <li>Set iOS Target SDK to 13.0 in Player Settings.</li>
           <li>Strip unused Engine code (Physics, Terrain, NavMesh).</li>
           <li>Implement "Offline Mode" handling in `GameManager` (cache runs locally).</li>
        </ul>
      </div>

    </SectionViewer>
  );
};