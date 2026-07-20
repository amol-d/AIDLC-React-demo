import { redirect } from 'next/navigation';

/** The index route sends users to home; the auth guard bounces to login. */
export default function Index() {
  redirect('/home');
}
