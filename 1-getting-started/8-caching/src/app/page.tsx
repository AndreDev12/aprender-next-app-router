import { cacheLife } from 'next/cache';

export default async function Page() {
  'use cache';
  cacheLife('hours');

  const users = await db.query('SELECT * FROM users');

  return (
    <div>
      {users.map((user: any) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </div>
  );
}
