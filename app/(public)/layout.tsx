// @ts-nocheck
import PublicHeader from "../_components/PublicHeader";
import PublicFooter from "../_components/PublicFooter";

export default function PublicLayout({ children }) {
  return (
    <>
      <PublicHeader />
      <main>{children}</main>
      <PublicFooter />
    </>
  );
}
