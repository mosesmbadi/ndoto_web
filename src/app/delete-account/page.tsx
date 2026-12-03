import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { SITE } from "@/lib";

export const metadata: Metadata = { title: "Delete your account" };

// Google Play requires a web page that explains how to request account and data deletion.
export default function DeleteAccount() {
  return (
    <LegalPage title="Delete your Ndoto account">
      <h2>Delete it in the app</h2>
      <ol>
        <li>Open Ndoto and go to the <strong>Me</strong> tab.</li>
        <li>Scroll to the bottom and tap <strong>Delete account</strong>.</li>
        <li>Confirm. You are signed out and your profile is hidden straight away.</li>
      </ol>

      <h2>Or ask us to delete it</h2>
      <p>No longer have the app? You don&apos;t need to reinstall it.</p>
      <p>
        Email <a href={`mailto:${SITE.privacyEmail}?subject=Delete%20my%20Ndoto%20account`}>{SITE.privacyEmail}</a>{" "}
        from the email address of the Google or Facebook account you sign in with, and ask us to delete your account.
        We may ask you to confirm it is you. Your profile is hidden as soon as we act on the request.
      </p>
      <p>
        Want a break instead? In the app, open the <strong>Me</strong> tab and tap <strong>Pause my profile</strong>.
        You are hidden from Discover, and your matches, chats and wallet balance are kept until you resume.
      </p>

      <h2>What is deleted, and when</h2>
      <ul>
        <li>Your profile, photos, likes, matches, messages, unlocks, settings and push devices are permanently deleted 30 days after you ask.</li>
        <li>Until then you can change your mind: email us and we restore the account. After 30 days it can&apos;t be recovered.</li>
        <li>Any wallet balance is lost and isn&apos;t refunded.</li>
        <li>We keep payment records as long as tax and accounting law requires, safety reports made by or about the account, and minimal records of accounts banned for safety reasons to stop them returning.</li>
      </ul>
    </LegalPage>
  );
}
