'user server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

import { auth } from '@/lib/auth';

export async function createPost(formData: FormData) {
  const session = await auth();
  if (!session?.user) {
    throw new Error('Unauthorized');
  }
  // Mutate data
  // ...

  revalidatePath('/posts');
  redirect('/posts');
}

// Revalidate data
// import { revalidatePath } from 'next/cache';

// import { auth } from '@/lib/auth';

// export async function createPost(formData: FormData) {
//   'use server';
//   const session = await auth();
//   if (!session?.user) {
//     throw new Error('Unauthorized');
//   }

//   // Mutate data
//   // ...

//   revalidatePath('/posts');
// }

// Refresh data
// 'user server';

// import { refresh } from 'next/cache';

// import { auth } from '@/lib/auth';

// export async function updatePost(formData: FormData) {
//   const session = await auth();
//   if (!session?.user) {
//     throw new Error('Unauthorized');
//   }

//   // Mutate data
//   // ...

//   refresh();
// }

// import { auth } from '@/lib/auth';

// export async function createPost(formData: FormData) {
//   'use server';
//   const session = await auth();
//   if (!session?.user) {
//     throw new Error('Unauthorized');
//   }

//   const title = formData.get('title');
//   const content = formData.get('content');

//   // Mutate data
//   // Revalidate cache
// }

// export async function deletePost(formData: FormData) {
//   'use server';
//   const session = await auth();
//   if (!session?.user) {
//     throw new Error('Unauthorized');
//   }

//   const id = formData.get('id');

//   // Verify the user owns this resource before deleting
//   // Mutate data
//   // Revalidate cache
// }
