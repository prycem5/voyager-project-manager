'use client'
 
/*I used claude to abstract the user session seen on Jimmy's webpage as it's required by every page past the splash page. Using this just saves time copy-pasting the code in every webpage heron.
- Pryce M.*/

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getUserSession } from '../actions/auth';
 
interface User {
  name: string;
  pfpIndex: number;
  email: string;
  isManager: boolean;
}
 
export const useRequireAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
 
  useEffect(() => {
    getUserSession().then((session) => {
      if (!session) {
        router.push('/splash');
      } else {
        setUser(session);
      }
      setLoading(false);
    });
  }, [router]);
 
  return { user, loading };
}
 
