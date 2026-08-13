// This page is deprecated. Please use /artist/login/page.tsx for the full-featured ArtistLoginPage.
import { redirect } from 'next/navigation';

export default function DeprecatedArtistLogin() {
  redirect('/artist/login');
  return null;
}
