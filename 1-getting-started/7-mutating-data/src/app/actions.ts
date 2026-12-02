'user server';

import { auth } from '@/lib/auth';

export async function createPost(formData: FormData) {
  const session = await auth();
  if (!session?.user) {
    throw new Error('Unauthorized');
  }

  const title = formData.get('title');
  const content = formData.get('content');

  // Mutate data
  // Revalidate cache
}
