/*
 * Terms & Conditions, Privacy Policy, Disclaimer, About.
 * Yeh ek template hai. Play Store par lagane se pehle kisi wakeel se check karwa lein.
 */
window.BARKAT_LEGAL = function (C) {
  const UPDATED = "2 November 2026";
  const app = C.APP_NAME, co = C.COMPANY, mail = C.SUPPORT_EMAIL;
  const mailLink = '<a href="mailto:' + mail + '">' + mail + '</a>';

  const terms = `
<h1>Terms &amp; Conditions</h1>
<p class="tip">Last updated: ${UPDATED}</p>
<div class="ursum"><b>In short:</b> ${app} is a free record-keeping app. You are responsible for your own data. Do not use the App for anything unlawful. The App may show ads. The App is provided "as is".</div>
<p>These Terms &amp; Conditions ("Terms") govern your use of the <b>${app}</b> mobile application and website (the "App"), developed and published by <b>${co}</b> ("we", "us", "our"). By installing or using the App you agree to these Terms. If you do not agree, please do not use the App.</p>
<h2>1. What the App does</h2>
<p>${app} is a record-keeping tool for personal budgets and small businesses. It lets you record income, expenses, sales, credit (udhaar) accounts, stock and related notes, and view summaries of that information.</p>
<h2>2. Your account and data</h2>
<ul>
<li>You need an account (email or Google) to use the App. Keep your password secret; you are responsible for activity on your account. We may suspend accounts that break these Terms.</li>
<li>Your records are stored on your device and, if you choose, in a backup file you choose to save. Team business records are stored online for the members of that team.</li>
<li>You are solely responsible for the accuracy of the information you enter and for keeping backups. We do not have access to your records and cannot recover them for you.</li>
<li>If you connect Google Drive, you also agree to Google's terms of service.</li>
</ul>
<h2>3. Acceptable use</h2>
<p>You agree not to use the App to record or facilitate any unlawful activity, including fraud, money laundering, tax evasion, illegal lending (such as interest-based lending prohibited by law), or the harassment of any person. Messages you send to customers (for example WhatsApp reminders) are your own responsibility and must comply with applicable law.</p>
<h2>4. Premium and advertising</h2>
<p>Some features (such as more businesses, staff accounts and an ad-free experience) are available in Premium. Premium may be granted or removed by ${co} as described in the App. The free version of the App may display advertisements served by Google AdMob. Advertisers are responsible for their own content. Clicking an ad may take you to a third-party website or app that is not controlled by us.</p>
<h2>5. Intellectual property</h2>
<p>The App's name, logo, design and code are the property of ${co}. You may not copy, modify, resell or redistribute the App, or remove any notices, without our written permission. The data you enter remains yours.</p>
<h2>6. No warranty</h2>
<p>The App is provided "as is" and "as available", without warranties of any kind, express or implied, including fitness for a particular purpose, accuracy, or uninterrupted availability.</p>
<h2>7. Limitation of liability</h2>
<p>To the maximum extent permitted by law, ${co} shall not be liable for any loss of data, loss of profit, business interruption, or any indirect, incidental or consequential damages arising from your use of, or inability to use, the App, including errors in calculations or records.</p>
<h2>8. Changes and termination</h2>
<p>We may update the App or these Terms from time to time. Continued use after an update means you accept the revised Terms. You may stop using the App at any time by uninstalling it.</p>
<h2>9. Governing law</h2>
<p>These Terms are governed by the laws of the Islamic Republic of Pakistan. Any dispute shall be subject to the jurisdiction of the competent courts of Pakistan.</p>
<h2>10. Contact</h2>
<p>${co}<br>Email: ${mailLink}</p>`;

  const privacy = `
<h1>Privacy Policy</h1>
<p class="tip">Last updated: ${UPDATED}</p>
<div class="ursum"><b>In short:</b> To log in, your name and email are stored in Firebase. Your records are stored on your phone and, if you choose, in a backup file you choose to save. Records of a team business are stored in Firebase only for that team. Google uses some device information to show ads.</div>
<p>This Privacy Policy explains how <b>${app}</b>, published by <b>${co}</b>, handles information. We designed the App so that we do not collect, store or sell your financial records.</p>
<h2>1. Your account</h2>
<p>To use the App you sign in with an email and password or with Google, provided by Google Firebase Authentication. We store a small account profile in Google Firebase (Cloud Firestore): your name, email address, account creation date, last time you opened the App, device type (Android or web), app version, and your plan (Free or Premium). We use this only to run your account, provide Premium, prevent abuse, and send you service messages or announcements. You can ask us to delete your account at any time by emailing ${mailLink}.</p>
<h2>2. Information you enter</h2>
<p>Records you create in the App (income, expenses, sales, customer or supplier names and phone numbers, stock, notes) are stored <b>on your device</b>. ${co} does not read them.</p>
<p><b>Team businesses:</b> if you turn on "Team" for a business so that staff can use it, that business's records are stored in Google Firebase so that you and the members you invite can see them. Only members of that business can access them. If you remove the team business, its online records are deleted.</p>
<h2>3. Backup files (optional)</h2>
<p>You can save a backup file or an Excel (CSV) export of your records and choose where it goes using your phone's share menu, for example your own Google Drive, WhatsApp or email. The App does not read your Google Drive or any other files.</p>
<h2>4. Advertising (Google AdMob)</h2>
<p>The Android App may show ads through Google AdMob. To serve and measure ads, Google may collect and use information such as your device's advertising ID, IP address, approximate location, device type and app interactions. This is governed by Google's privacy policy (<a href="https://policies.google.com/privacy" target="_blank" rel="noopener">policies.google.com/privacy</a>) and how Google uses information from apps that use its services (<a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">policies.google.com/technologies/partner-sites</a>). You can reset your advertising ID or opt out of personalised ads in your Android device settings (Settings → Google → Ads).</p>
<h2>5. Permissions</h2>
<p>The App uses Internet access (for Google Drive backup and ads). It does not access your contacts, camera, microphone, SMS or precise location.</p>
<h2>6. Sharing</h2>
<p>We do not sell or share your records with anyone. When you use features like WhatsApp reminders or CSV sharing, the information goes to the app or person you choose, under your control.</p>
<h2>7. Data retention and account deletion</h2>
<p>You can delete your account and all records saved online at any time in the App: More → My account → Delete my account. You can also request deletion by emailing ${mailLink} from your account email; we delete the account and its data within 30 days. Data saved only on your phone is removed when you uninstall the App.</p>
<h2>8. Children</h2>
<p>The App is not directed at children under 13, and we do not knowingly collect information from children.</p>
<h2>9. Security</h2>
<p>Your data is protected by your device's security and by your Google account. Please keep your phone locked and your Google account secure.</p>
<h2>10. Changes</h2>
<p>We may update this policy. The "Last updated" date above shows the latest version.</p>
<h2>11. Contact</h2>
<p>For any privacy question or request: ${co}, ${mailLink}</p>`;

  const disclaimer = `
<h1>Disclaimer</h1>
<p class="tip">Last updated: ${UPDATED}</p>
<div class="ursum"><b>In short:</b> ${app} is only a record-keeping tool. It does not give financial, tax, legal or religious advice. Consult an expert before important decisions. You are responsible for the accuracy of your records.</div>
<ul>
<li><b>Not financial, tax or legal advice.</b> ${app} is a record-keeping and calculation tool. Nothing in the App is financial, investment, tax, accounting, legal or religious (Shariah) advice. Consult a qualified professional before making important decisions.</li>
<li><b>Accuracy.</b> Totals, profit and balances are calculated only from the entries you make. Wrong or missing entries will give wrong results. Always verify important figures.</li>
<li><b>Not an official record.</b> Records in the App are not an official ledger for tax authorities (such as FBR) or courts, unless you independently verify and present them as such.</li>
<li><b>Business categories</b> in the App are general examples for convenience. They do not imply any licence, registration or approval for a business.</li>
<li><b>Third-party services.</b> Google Drive, WhatsApp and advertisements are provided by third parties. We are not responsible for their availability, content or policies.</li>
<li><b>Loss of data.</b> We are not responsible for data lost due to device damage, uninstalling the App, clearing app data, or not keeping a backup.</li>
</ul>
<p>By using the App you accept this Disclaimer.</p>`;

  const about = `
<div style="display:flex;gap:14px;align-items:center"><img src="logo.svg" alt="" style="width:64px;height:64px;border-radius:16px"><div><h1 style="margin:0">${app}</h1><p class="tip" style="margin:0">${C.TAGLINE} · v${C.VERSION}</p></div></div>
<p>${app} is a simple app for your home budget and for any kind of business: sales, expenses, credit book, stock and profit. Your data stays on your phone and in a backup file you choose to save.</p>
<h2>Developed by</h2>
<p><b>${co}</b></p>
<h2>Contact &amp; Support</h2>
<p>Have a problem, a suggestion or a feature request? Email us:<br>${mailLink}</p>
<p class="tip">© 2026 ${co}. All rights reserved.</p>`;

  return { terms, privacy, disclaimer, about };
};
