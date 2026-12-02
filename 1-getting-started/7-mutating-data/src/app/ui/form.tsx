import { createPost } from '@/app/actions';

export function Form() {
  return (
    <form action={createPost}>
      <input type="text" name="title" />
      <input type="text" name="content" />
      <input type="submit">Create</input>
    </form>
  );
}
