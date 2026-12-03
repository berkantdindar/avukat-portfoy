import { notFound } from 'next/navigation'

/** Any URL that matches no page renders this language's 404 inside the site layout. */
export default function CatchAll() {
  notFound()
}
