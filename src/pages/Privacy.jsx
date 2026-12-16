import { useEffect } from "react";
import { Link } from "react-router";

const TITLE = "Privacy Policy – Jarvis";

export default function Privacy() {
  useEffect(() => {
    const prev = document.title;
    document.title = TITLE;
    document.body.classList.add("plain-page");
    window.scrollTo(0, 0);
    return () => {
      document.title = prev;
      document.body.classList.remove("plain-page");
    };
  }, []);

  return (
    <div className="policy-wrap">
      <main className="policy">
        <p className="policy-back"><Link to="/">&larr; Back to Manav Patel's portfolio</Link></p>
        <h1>{TITLE}</h1>
        <p className="policy-date">Last updated: November 22, 2026</p>

        <p>Jarvis is a personal assistant that I (Manav Patel) built for my own use. It runs on my own computer and phone. It is not offered to the public, and the only person who signs in to it is me.</p>

        <h2>What Jarvis accesses</h2>
        <ul>
          <li>Google Calendar (calendar.events): to read my upcoming events and add or delete events when I ask it to.</li>
          <li>Microsoft Outlook.com (email and calendar): to read, search, send and reply to my email and manage my calendar when I ask it to.</li>
          <li>Gmail: to read, search, send and reply to my email when I ask it to.</li>
        </ul>

        <h2>How the data is used</h2>
        <p>Calendar and email content is used only to answer my own requests. Jarvis always asks me to confirm before it sends an email or deletes anything. To understand a request, the request and the relevant results may be sent to the AI service that powers Jarvis (Anthropic's Claude API); it is used to produce the answer and not for advertising.</p>

        <h2>Storage and security</h2>
        <p>Sign-in keys and passwords are stored only on my own computer, encrypted with Windows data protection. Jarvis does not run on a public server and does not keep a copy of my mailbox or calendar. No data is sold, shared or transferred to anyone else.</p>

        <h2>Google user data</h2>
        <p>Jarvis's use of information received from Google APIs adheres to the Google API Services User Data Policy (<a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">https://developers.google.com/terms/api-services-user-data-policy</a>), including the Limited Use requirements.</p>

        <h2>Removing access</h2>
        <p>Access can be removed at any time from the Jarvis Accounts screen, from Google account permissions (<a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">https://myaccount.google.com/permissions</a>), or from Microsoft account app permissions (<a href="https://account.live.com/consent/Manage" target="_blank" rel="noopener noreferrer">https://account.live.com/consent/Manage</a>).</p>

        <h2>Contact</h2>
        <p><a href="mailto:manavpatel9876@gmail.com">manavpatel9876@gmail.com</a></p>
      </main>
    </div>
  );
}
