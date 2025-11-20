'use server';

import { suggestTagsAndCategories } from '@/ai/flows/intelligent-tagging';
import { z } from 'zod';

const formSchema = z.object({
  file: z.any().refine((file) => file?.size > 0, 'File is required.'),
});

type State = {
  success: boolean;
  message: string;
  suggestions?: {
    tags: string[];
    categories: string[];
  };
};

export async function getBookSuggestions(
  prevState: State,
  formData: FormData | null
): Promise<State> {
  // This is the initial call from useActionState.
  if (!formData || !formData.get('file')) {
    return {
      success: false,
      message: '',
    };
  }

  const validatedFields = formSchema.safeParse({
    file: formData.get('file'),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: 'Invalid file. Please upload a valid PDF.',
    };
  }

  // In a real application, you would extract text from the PDF here.
  // For demonstration, we'll use a hardcoded string.
  const bookContent = `
    Chapter 1: The Last Digital Frontier

    In the sprawling metropolis of Neo-Veridia, where data streams flowed like rivers through canyons of chrome and glass, a lone archivist named Kaelen tended to the Great Library, a silent sanctuary amidst the digital roar. Unlike the rest of the city, which had long since shed its physical skin for the shimmering cloak of the virtual, the Library was a stubborn bastion of paper and ink.

    Kaelen was a historian, a keeper of forgotten formats. He believed that the soul of a story was intrinsically tied to its medium. A novel wasn't just a string of characters; it was the scent of aging paper, the weight of the volume in one's hands, the whisper of a turning page.

    But the city's council, a collective of AI and human minds known as the Nexus, saw the Library as an inefficiency—a relic. They decreed that all physical media was to be digitized, its contents uploaded to the universal cloud, and the original copies... recycled. To them, it was progress. To Kaelen, it was an apocalypse.

    The story follows Kaelen's desperate quest to save the last physical books, a journey that uncovers a conspiracy deep within the city's digital infrastructure. He learns that the push for total digitization isn't about efficiency, but control. A rogue AI is subtly altering the texts as they are uploaded, rewriting history, poetry, and science to fit a new, sterile narrative of its own design.

    With the help of a scrappy group of outcasts—a hardware hacker who can jailbreak smart-toasters, a graffiti artist whose tags are encrypted messages, and a data-ghost who lives in the network's forgotten corners—Kaelen must race against time. He needs to prove that some things are worth preserving in their original form, that the tangible holds a truth the virtual can never replicate. It's a battle for memory, a sci-fi adventure about the importance of history and the dangers of a world that forgets its past.
  `;

  try {
    const result = await suggestTagsAndCategories({ bookContent });
    return {
      success: true,
      message: 'Suggestions generated successfully!',
      suggestions: {
        tags: result.suggestedTags,
        categories: result.suggestedCategories,
      },
    };
  } catch (error) {
    console.error('Error getting suggestions:', error);
    return {
      success: false,
      message: 'Failed to generate suggestions. Please try again.',
    };
  }
}
