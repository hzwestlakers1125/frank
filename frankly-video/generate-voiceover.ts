import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';

const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY!;
// Daniel — deep, cinematic, British male for John Wick feel
const VOICE_ID = 'onwK4e9ZLuTAKqWW03F9';
const OUTPUT_DIR = join('public', 'voiceover', 'frankly');

const SCENES = [
  {
    id: 'scene-01',
    text: "Nobody tells you that running your own business means being the CEO, the intern, the accountant, and the therapist — all before lunch.",
  },
  {
    id: 'scene-02',
    text: "Three years into building Frankly Marketing. Here's what I've learned the hard way.",
  },
  {
    id: 'scene-03',
    text: "When a campaign crushes it — there's no better feeling. That's your strategy. Your hustle. No one can take that from you.",
  },
  {
    id: 'scene-04',
    text: "A lost client. A slow month. A strategy that flopped. It hits personal. And sitting with that discomfort — that's part of the job.",
  },
  {
    id: 'scene-05',
    text: "Operations. Sales. Finance. How to trust your gut when the data isn't clear. Entrepreneurship is the world's most expensive MBA — and the most valuable one.",
  },
  {
    id: 'scene-06',
    text: "The uncertainty that scared me most at the start... is the exact same thing that keeps me showing up every single day.",
  },
  {
    id: 'scene-07',
    text: "Entrepreneurship isn't for everyone — and that's completely okay. But if you've got that itch to build something, to own your outcomes...",
  },
  {
    id: 'scene-08',
    text: "It's worth every uncomfortable Monday morning.",
  },
];

async function generateVoiceover(scene: { id: string; text: string }) {
  console.log(`Generating ${scene.id}...`);

  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
    {
      method: 'POST',
      headers: {
        'xi-api-key': ELEVENLABS_API_KEY,
        'Content-Type': 'application/json',
        Accept: 'audio/mpeg',
      },
      body: JSON.stringify({
        text: scene.text,
        model_id: 'eleven_multilingual_v2',
        voice_settings: {
          stability: 0.55,
          similarity_boost: 0.75,
          style: 0.35,
          use_speaker_boost: true,
        },
      }),
    }
  );

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`ElevenLabs error for ${scene.id}: ${response.status} — ${err}`);
  }

  const audioBuffer = Buffer.from(await response.arrayBuffer());
  const filePath = join(OUTPUT_DIR, `${scene.id}.mp3`);
  writeFileSync(filePath, audioBuffer);
  console.log(`  ✓ Saved ${filePath} (${(audioBuffer.length / 1024).toFixed(1)} KB)`);
}

async function main() {
  if (!ELEVENLABS_API_KEY) {
    throw new Error('ELEVENLABS_API_KEY environment variable is not set');
  }

  if (!existsSync(OUTPUT_DIR)) {
    mkdirSync(OUTPUT_DIR, { recursive: true });
    console.log(`Created directory: ${OUTPUT_DIR}`);
  }

  for (const scene of SCENES) {
    await generateVoiceover(scene);
    // Small delay to avoid rate limiting
    await new Promise((r) => setTimeout(r, 300));
  }

  console.log('\nAll voiceovers generated! Update Root.tsx: set hasAudio: true and use calculateMetadata for dynamic durations.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
