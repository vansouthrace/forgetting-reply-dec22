import { mkdirSync, writeFileSync } from 'node:fs';

// One standalone sentence, well under the 200-character cap: the nod that
// felt like a reply, because the phone was treated like a person in the room.
const entry =
  'Sorry, I read your text, nodded at my phone like we were in the same room, and walked away fully convinced that counted as a reply.';

function writeEntry(): void {
  try {
    mkdirSync('/output', { recursive: true });
    writeFileSync('/output/entry.txt', entry + '\n');
  } catch {
    mkdirSync('./output', { recursive: true });
    writeFileSync('./output/entry.txt', entry + '\n');
  }
}

writeEntry();
