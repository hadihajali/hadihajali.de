import { Portfolio, pageMetadata } from "./portfolio";

export const metadata = pageMetadata("de");

export default function Page() {
  return <Portfolio lang="de" />;
}
