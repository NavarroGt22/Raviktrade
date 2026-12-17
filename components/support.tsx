import { CONTACT_EMAIL } from "@/lib/site";

export function Support() {
  if (!CONTACT_EMAIL || !/^[^@\s]+@[^@\s]+\.[a-z]+$/i.test(CONTACT_EMAIL)) return null;
  return <p className="mt-4 text-sm">Atendimento <a className="link" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>;
}
