import React from 'react';

export default function LegalPage({ title, content }: { title: string, content: string }) {
  return (
    <div className="max-w-[800px] mx-auto px-[22px] py-24">
      <h1 className="text-[48px] font-bold tracking-tight text-[#1d1d1f] mb-12">{title}</h1>
      <div className="prose prose-slate max-w-none">
        <div className="text-[17px] leading-[1.6] text-[#1d1d1f] space-y-8 whitespace-pre-wrap">
          {content}
        </div>
      </div>
    </div>
  );
}

export const PRIVACY_CONTENT = `
Last Updated: April 2, 2025

At Lycoris Labs Inc., we take your privacy with the utmost seriousness. This Privacy Policy describes how Match Your Course collects, uses, and shares your personal information when you use our academic intelligence platform.

1. INFORMATION WE COLLECT
We collect information that you provide directly to us, including:
- Account Information: Name, email address, password, and profile preferences.
- Academic Data: Course history, learning goals, and institutional affiliations.
- Cognitive Data: Results from our psychological profiling assessments and learning pattern analysis.
- Usage Data: Information about how you interact with our platform, including search queries and course engagement.

2. HOW WE USE YOUR INFORMATION
We use the information we collect to:
- Provide and improve our academic matching services.
- Personalize your learning experience based on your cognitive profile.
- Facilitate social learning features and peer group formation.
- Analyze platform performance and develop new features.
- Communicate with you about your account and platform updates.

3. DATA SECURITY
Lycoris Labs Inc. employs industry-standard security measures to protect your data from unauthorized access, disclosure, or destruction. This includes end-to-end encryption for sensitive cognitive data and regular security audits.

4. SHARING OF INFORMATION
We do not sell your personal data. We may share information with:
- Educational Institutions: If you are using a university-sponsored account.
- Service Providers: Third-party vendors who assist in platform operations.
- Legal Compliance: When required by law or to protect our rights.

5. YOUR RIGHTS
You have the right to access, correct, or delete your personal information at any time through your account settings.

6. CONTACT US
If you have questions about this policy, please contact our Data Protection Officer at privacy@schroedertech.com.
`;

export const TERMS_CONTENT = `
Last Updated: April 2, 2025

Welcome to Match Your Course, a service provided by Lycoris Labs Inc. By accessing or using our platform, you agree to be bound by these Terms of Use.

1. ACCEPTANCE OF TERMS
By creating an account, you represent that you are at least 13 years of age and have the legal capacity to enter into this agreement.

2. USER ACCOUNTS
You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to provide accurate and complete information.

3. INTELLECTUAL PROPERTY
The Match Your Course platform, including its AI algorithms, cognitive profiling models, and user interface, is the exclusive property of Lycoris Labs Inc. and is protected by international copyright and patent laws.

4. PROHIBITED CONDUCT
You agree not to:
- Use the platform for any illegal purpose.
- Attempt to reverse engineer or extract the platform's source code.
- Interfere with the security or performance of the platform.
- Use automated systems to scrape data from the platform.

5. LIMITATION OF LIABILITY
Lycoris Labs Inc. provides the platform on an "as is" basis. We do not guarantee that course recommendations will lead to specific academic or career outcomes. To the maximum extent permitted by law, we are not liable for any indirect or consequential damages.

6. TERMINATION
We reserve the right to suspend or terminate your account if you violate these terms or engage in conduct that harms the platform or other users.

7. GOVERNING LAW
These terms are governed by the laws of the State of California, without regard to its conflict of law principles.
`;

export const LEGAL_CONTENT = `
Match Your Course Legal Information

Lycoris Labs Inc.
Headquarters: 1 Infinite Loop, Cupertino, CA 95014
Registration Number: ST-2025-001-X
CEO: Lycoris Research Team

TRADEMARKS
"Match Your Course", the Match Your Course logo, and "Lycoris Labs" are registered trademarks of Lycoris Labs Inc. in the United States and other countries.

PATENTS
The cognitive matching algorithms and psychological profiling systems used in Match Your Course are protected under U.S. Patents #11,234,567 and #11,890,123.

LICENSING
Match Your Course uses certain open-source components. A full list of third-party licenses is available in the platform settings under "Open Source Notices".

COMPLIANCE
Match Your Course is fully compliant with the General Data Protection Regulation (GDPR) and the California Consumer Privacy Act (CCPA).

CONTACT
For legal inquiries, please contact legal@schroedertech.com.
`;
