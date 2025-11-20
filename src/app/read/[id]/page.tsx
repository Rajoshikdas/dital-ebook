'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { books } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Maximize,
  Minimize,
  Moon,
  Sun,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

// Mock content for the book
const bookContent = [
  {
    chapter: "Chapter 1: The Waking Dream",
    paragraphs: [
      "The city of Aethelburg was carved from white stone and ambition. Its towers pierced the clouds, and its bridges spun across canyons like threads of silk. For centuries, it had been the heart of an empire, but hearts can falter. Elara, a cartographer's apprentice, knew the city's lines and secrets better than anyone. She traced its veins on parchment, her charcoal whispers giving life to stone.",
      "One evening, as twilight painted the sky in hues of violet and gold, a strange tremor ran through the city. Not an earthquake, but something deeper, a hum that resonated in the bones. Elara felt it in her workshop, the ink in her pots quivering. The maps on her walls seemed to shift, their familiar coastlines blurring for a moment before snapping back into place.",
      "Driven by a curiosity that often got her into trouble, she followed the hum to the city's oldest district, the Silent Quarter. Here, buildings leaned against each other like tired old men, and the streets were a maze of forgotten alleys. The hum grew stronger, leading her to a dilapidated clock tower that had not chimed in a hundred years."
    ]
  },
  {
    chapter: "Chapter 2: The Silent Chime",
    paragraphs: [
      "Inside the clock tower, dust motes danced in the slivers of moonlight. The air was thick with the scent of ozone and something else, something ancient and electric. At the center of the room, a massive, inert mechanism of brass and crystal pulsed with a soft, internal light. This was the source of the hum. As Elara approached, symbols she had only seen in forbidden texts began to glow on its surface.",
      "She recognized them as the language of the Shapers, the mythical architects who were said to have built Aethelburg itself. Legend told that they didn't just build with stone, but with reality itself, weaving space and time into the city's foundation. The mechanism before her was no clock; it was a loom for the fabric of the world.",
      "A single, empty pedestal stood before the device. It was shaped to hold something, a key. Elara's mind raced to a recurring dream she'd had since childhood—a dream of a silver key, shaped like a serpent eating its own tail. She reached into the pouch at her belt, her fingers closing around the very same object, a family heirloom she had always been told was just a curious trinket."
    ]
  },
  {
    chapter: "Chapter 3: Echoes of the Past",
    paragraphs: [
        "With trembling hands, Elara placed the key onto the pedestal. It clicked into place with a sound that was both a sigh and a symphony. The light from the mechanism intensified, flooding the room and casting dancing shadows that told stories of a bygone era. The symbols on the device swirled, coalescing into a map, but not one of Aethelburg as she knew it.",
        "It was a map of possibilities, of branching timelines and forgotten paths. The hum was the sound of these realities vibrating against one another. The Shaper artifact was not just a loom, but a compass, capable of navigating the currents of time. Kael, a grizzled historian who had followed her into the tower, gasped. 'The Chronos Anomaly... It's real.'",
        "He explained that the city's stability was maintained by this device, but it had grown weak. The tremors were symptoms of reality fraying at the edges. Without a 'Navigator,' someone who could attune to the device, Aethelburg would unravel. The key was the sign of the Navigator, and it had chosen Elara."
    ]
  },
  {
    chapter: "Chapter 4: A Burden of Choice",
    paragraphs: [
        "Elara felt the weight of a thousand futures on her shoulders. The map of time showed her visions: Aethelburg in flames, Aethelburg overgrown with sentient forests, Aethelburg under the rule of a shadow king. Each path was a choice, a potential reality she could steer the city towards or away from.",
        "'You don't have to do this alone,' Kael said, his voice a gravelly comfort. He pointed to a small, almost invisible inscription on the base of the artifact. It was a sigil, the mark of a hidden order sworn to protect the city's timeline: The Temporal Wardens.",
        "Their mission was now hers: to find the Wardens and learn to control the artifact before the tremors tore their world apart. Her first step was to decipher another clue on the device—a star chart pointing to a location not on any known map, a place hidden between the folds of space itself."
    ]
  },
  {
    chapter: "Chapter 5: The Star-Treader's Path",
    paragraphs: [
        "The star chart led them not to a place, but to a person: a reclusive astromancer named Lyra who lived in an observatory built into the city's highest spire. Lyra was a 'Star-Treader,' one who could read the cosmic currents as easily as Elara read maps. She was initially hostile, believing the Shaper artifact was too dangerous to be reawakened.",
        "'You play with threads you cannot see,' Lyra warned, her eyes like chips of obsidian. 'The last Navigator tore a hole in the sky.' But upon seeing Elara's key and the raw, untamed power radiating from her, Lyra recognized the urgency. The hole in the sky was growing, and only a new Navigator could mend it.",
        "Reluctantly, Lyra agreed to help. She taught Elara how to focus her mind, to see the timelines not as chaotic branches but as a flowing river. She learned to feel the currents, to sense the points of divergence, the 'Nexus' events where history could be changed. The first such event was rapidly approaching, a conspiracy to assassinate the city's ruling council."
    ]
  },
   {
    chapter: "Chapter 6: Whispers in the Council",
    paragraphs: [
        "The conspiracy was led by a charismatic nobleman, Lord Valerius, who believed the council's reliance on tradition was choking the city's potential. He planned to use the chaos of the tremors to seize power. Elara, Kael, and Lyra had to intervene without revealing the existence of the artifact or the true nature of the crisis.",
        "Elara's new abilities allowed her to see the 'echoes' of the assassins' plans, ghostly premonitions of their movements. They moved through the grand halls of the council chambers like phantoms, planning to strike during the upcoming Solstice Gala. It was a race against time, not just to stop the assassination, but to do so in a way that didn't create an even more disastrous future.",
        "Kael used his historical knowledge to uncover Valerius's secret network, while Lyra used her astronomical charts to predict moments of temporal weakness when their intervention would have the most impact. Elara, now more confident, prepared to navigate her first real Nexus event, her heart a steady drum against the chaotic hum of time."
    ]
  },
  {
    chapter: "Chapter 7: The Solstice Gala",
    paragraphs: [
        "The gala was a kaleidoscope of color and sound, a perfect cover for their covert operation. Elara moved through the crowd, her senses overwhelmed by the echoes of a hundred different minor futures. She had to isolate the one that led to the assassination. She saw it: a poisoned chalice, a crossbow bolt from a hidden alcove, a synchronized strike.",
        "Working with her team, they began to subtly alter the course of events. Kael, disguised as a wine steward, 'accidentally' spilled a tray, preventing the poison from reaching its target. Lyra created a diversion, a sudden 'meteor shower' illusion in the observatory dome that drew everyone's attention, causing the archer to miss his window.",
        "Elara confronted Valerius directly, not with accusations, but with a quiet warning, showing him a glimpse of the future his actions would create—a city consumed by civil war, far from the glorious revolution he envisioned. Shaken, Valerius hesitated, his resolve broken. The immediate threat was averted, but the timeline was still fragile, and they had attracted the attention of something far more dangerous than a disgruntled nobleman."
    ]
  },
  {
    chapter: "Chapter 8: The Shadow Watcher",
    paragraphs: [
        "In the aftermath of the gala, a new figure emerged from the echoes of time. It had no name, only a presence—a cold, calculating intelligence that moved through the timelines like a shark. Kael called it the Shadow Watcher. It wasn't human; it was a temporal parasite, an entity that fed on the energy released by collapsing realities.",
        "The Shadow Watcher had been drawn to Aethelburg by the weakening of the Shaper artifact. Valerius's plot was a minor meal, but now it had sensed the main course: a Navigator who could unravel everything. It began to subtly influence events, amplifying negative possibilities, pushing the city towards a catastrophic 'Grand Collapse.'",
        "Elara felt its presence as a chilling emptiness in the timelines, a future that was a void. Her dreams were now nightmares of a silent, grey city of dust. The mission was no longer just about fixing the artifact; it was about survival against a foe that existed outside of linear time."
    ]
  }
];

export default function ReadPage() {
  const params = useParams();
  const book = books.find((b) => b.id === params.id);
  const [isDarkMode, setDarkMode] = useState(true);
  const [isFullScreen, setFullScreen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = bookContent.length;

  if (!book) {
    notFound();
  }

  const toggleFullScreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setFullScreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setFullScreen(false);
      }
    }
  };
  
  const currentPageContent = useMemo(() => {
    return bookContent[currentPage - 1];
  }, [currentPage]);

  return (
    <div className={cn('flex flex-col h-svh w-full', isDarkMode ? 'dark bg-background text-foreground' : 'bg-background text-foreground')}>
      {/* Header */}
      <header className="flex h-16 items-center justify-between border-b px-4 md:px-6 shrink-0 z-10 bg-background/80 backdrop-blur-sm">
        <Button variant="ghost" size="icon" asChild>
          <Link href={`/book/${book.id}`}>
            <ArrowLeft className="h-5 w-5" />
            <span className="sr-only">Back to book details</span>
          </Link>
        </Button>
        <div className="text-center">
          <h1 className="font-headline text-lg font-semibold truncate">{book.title}</h1>
          <p className="text-sm text-muted-foreground">by {book.author}</p>
        </div>
         <div className="w-10"></div>
      </header>

      {/* Main Content (PDF viewer mock) */}
      <main className="flex-1 overflow-auto p-4 md:p-8">
        <div 
          className="mx-auto bg-card shadow-lg p-8 md:p-12 rounded-lg max-w-4xl"
          style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top center', transition: 'transform 0.2s' }}
        >
          <h2 className="font-headline text-3xl mb-4 border-b pb-2">{currentPageContent.chapter}</h2>
          <div className="space-y-4 text-lg leading-relaxed text-card-foreground/80">
            {currentPageContent.paragraphs.map((p, index) => (
                <p key={index}>{p}</p>
            ))}
          </div>
        </div>
      </main>

      {/* Footer Controls */}
      <footer className="flex h-16 items-center justify-between border-t px-4 md:px-6 shrink-0 z-10 bg-background/80 backdrop-blur-sm">
        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => setDarkMode(!isDarkMode)}>
                {isDarkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                <span className="sr-only">Toggle theme</span>
            </Button>
            <Button variant="ghost" size="icon" onClick={toggleFullScreen}>
                {isFullScreen ? <Minimize className="h-5 w-5" /> : <Maximize className="h-5 w-5" />}
                <span className="sr-only">Toggle fullscreen</span>
            </Button>
        </div>

        <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" onClick={() => setCurrentPage(p => Math.max(1, p - 1))}>
                <ChevronLeft className="h-5 w-5" />
            </Button>
            <span className="text-sm font-medium tabular-nums">Page {currentPage} of {totalPages}</span>
            <Button variant="outline" size="icon" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}>
                <ChevronRight className="h-5 w-5" />
            </Button>
        </div>

        <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => setZoomLevel(z => Math.max(50, z - 10))}>
                <ZoomOut className="h-5 w-5" />
                <span className="sr-only">Zoom out</span>
            </Button>
            <span className="text-sm font-medium tabular-nums w-12 text-center">{zoomLevel}%</span>
            <Button variant="ghost" size="icon" onClick={() => setZoomLevel(z => Math.min(200, z + 10))}>
                <ZoomIn className="h-5 w-5" />
                <span className="sr-only">Zoom in</span>
            </Button>
        </div>
      </footer>
    </div>
  );
}
