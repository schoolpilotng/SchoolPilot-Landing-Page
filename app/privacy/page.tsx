import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Mail, ShieldCheck, Clock } from "lucide-react"

/**
 * LAST_UPDATED
 * ─────────────────────────────────────────────────────────────
 * Change this date whenever you make a substantive change to
 * this policy. Format: "YYYY-MM-DD".
 *
 * This is deliberately a hardcoded constant, NOT generated from
 * `new Date()`. Auto-generated dates change on their own (e.g.
 * every new year) even when the policy hasn't changed, which
 * misleads users. Update it by hand, commit it, done.
 */
const LAST_UPDATED = "2026-11-10"
const EFFECTIVE_DATE = "2026-11-10"
const CONTACT_EMAIL = "support@schoolpilot.app"
const PRIVACY_EMAIL = "privacy@schoolpilot.app"
const COMPANY_NAME = "schoolPilot"
const COMPANY_LOCATION = "Nigeria"

export const metadata: Metadata = {
    title: "Privacy Policy - schoolPilot",
    description:
        "How schoolPilot collects, uses, stores, and protects personal data — including student, parent, and school staff information.",
}

function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
    })
}

const sections = [
    { id: "overview", title: "Overview" },
    { id: "who-we-are", title: "Who we are" },
    { id: "information-we-collect", title: "Information we collect" },
    { id: "childrens-privacy", title: "Children's privacy" },
    { id: "how-we-use", title: "How we use information" },
    { id: "legal-basis", title: "Legal basis for processing" },
    { id: "sharing", title: "When we share information" },
    { id: "data-security", title: "How we protect data" },
    { id: "data-retention", title: "How long we keep data" },
    { id: "your-rights", title: "Your rights" },
    { id: "cookies", title: "Cookies and analytics" },
    { id: "international", title: "International transfers" },
    { id: "changes", title: "Changes to this policy" },
    { id: "contact", title: "Contact us" },
]

export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="pt-16">
                {/* Hero */}
                <section className="border-b border-border">
                    <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
                        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-sm text-muted-foreground">
                            <ShieldCheck className="h-4 w-4" />
                            Legal
                        </div>

                        <h1 className="mt-6 text-4xl font-bold text-foreground md:text-5xl">
                            Privacy Policy
                        </h1>

                        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
                            This policy explains what personal information
                            {" "}{COMPANY_NAME} collects, why we collect it, how we
                            protect it, and the choices you have. It applies to our
                            website and to the {COMPANY_NAME} platform used by
                            schools.
                        </p>

                        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                            <span className="inline-flex items-center gap-1.5">
                                <Clock className="h-4 w-4" />
                                Last updated: {formatDate(LAST_UPDATED)}
                            </span>
                            <span>Effective: {formatDate(EFFECTIVE_DATE)}</span>
                        </div>
                    </div>
                </section>

                {/* Body */}
                <section className="mx-auto max-w-4xl px-6 py-16">
                    <div className="grid gap-12 md:grid-cols-[220px_1fr]">
                        {/* Table of contents */}
                        <aside className="hidden md:block">
                            <div className="sticky top-24">
                                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                                    On this page
                                </p>
                                <nav className="mt-3 space-y-1.5">
                                    {sections.map((s) => (
                                        <a
                                            key={s.id}
                                            href={`#${s.id}`}
                                            className="block text-sm text-muted-foreground hover:text-foreground"
                                        >
                                            {s.title}
                                        </a>
                                    ))}
                                </nav>
                            </div>
                        </aside>

                        {/* Content */}
                        <article className="prose-sm max-w-none space-y-10 text-muted-foreground">
                            <PolicySection id="overview" title="Overview">
                                <p>
                                    {COMPANY_NAME} is a school management platform used by
                                    schools to manage student records, attendance,
                                    academic results, and communication between teachers
                                    and parents. Schools use our platform; we do not
                                    operate schools ourselves.
                                </p>
                                <p>
                                    This policy explains what personal information we
                                    collect, why, how we protect it, and the choices you
                                    have. Where a school uses {COMPANY_NAME} to manage
                                    its records, that school is the data controller for
                                    the information it enters, and we act as a data
                                    processor on its behalf.
                                </p>
                            </PolicySection>

                            <PolicySection id="who-we-are" title="Who we are">
                                <p>
                                    {COMPANY_NAME} is operated from {COMPANY_LOCATION}.
                                    For the purposes of this policy, "we", "us", and "our"
                                    refer to {COMPANY_NAME}.
                                </p>
                                <p>
                                    If you have questions about this policy or your
                                    personal data, you can contact us at{" "}
                                    <a
                                        href={`mailto:${PRIVACY_EMAIL}`}
                                        className="font-medium text-primary hover:underline"
                                    >
                                        {PRIVACY_EMAIL}
                                    </a>
                                    .
                                </p>
                            </PolicySection>

                            <PolicySection
                                id="information-we-collect"
                                title="Information we collect"
                            >
                                <p>
                                    We collect information in a few different ways,
                                    depending on how you interact with the platform.
                                </p>

                                <h3 className="mt-6 text-base font-semibold text-foreground">
                                    Information schools provide about their community
                                </h3>
                                <p>
                                    When a school uses {COMPANY_NAME}, authorised school
                                    staff may enter information about:
                                </p>
                                <ul>
                                    <li>
                                        <strong className="text-foreground">Students</strong>{" "}
                                        — names, class assignments, attendance records,
                                        academic scores, and result cards.
                                    </li>
                                    <li>
                                        <strong className="text-foreground">Parents/guardians</strong>{" "}
                                        — names, email addresses, phone numbers, and links
                                        to their children's records.
                                    </li>
                                    <li>
                                        <strong className="text-foreground">Staff and teachers</strong>{" "}
                                        — names, roles, email addresses, and login details.
                                    </li>
                                    <li>
                                        <strong className="text-foreground">School information</strong>{" "}
                                        — school name, class structure, academic terms, and
                                        related organisational details.
                                    </li>
                                </ul>
                                <p>
                                    This information is provided by the school. Students
                                    do not create accounts themselves; parents only see
                                    records that the school has linked to them.
                                </p>

                                <h3 className="mt-6 text-base font-semibold text-foreground">
                                    Information you give us directly
                                </h3>
                                <ul>
                                    <li>
                                        <strong className="text-foreground">Account details</strong>{" "}
                                        — when you sign up or are invited to the platform,
                                        we collect your name, email address, password
                                        (stored securely hashed), and role.
                                    </li>
                                    <li>
                                        <strong className="text-foreground">Messages</strong>{" "}
                                        — messages sent through the platform between
                                        teachers, or between parents and teachers.
                                    </li>
                                    <li>
                                        <strong className="text-foreground">Contact requests</strong>{" "}
                                        — when you contact us via our website or email, we
                                        keep the details you send us so we can respond.
                                    </li>
                                </ul>

                                <h3 className="mt-6 text-base font-semibold text-foreground">
                                    Information collected automatically
                                </h3>
                                <ul>
                                    <li>
                                        <strong className="text-foreground">Usage data</strong>{" "}
                                        — pages visited, features used, and actions taken
                                        within the platform, to help us improve it and
                                        resolve issues.
                                    </li>
                                    <li>
                                        <strong className="text-foreground">Technical data</strong>{" "}
                                        — browser type, device type, approximate location
                                        (derived from IP address), and similar technical
                                        details.
                                    </li>
                                    <li>
                                        <strong className="text-foreground">Cookies</strong>{" "}
                                        — see the{" "}
                                        <a
                                            href="#cookies"
                                            className="font-medium text-primary hover:underline"
                                        >
                                            Cookies and analytics
                                        </a>{" "}
                                        section below.
                                    </li>
                                </ul>
                            </PolicySection>

                            <PolicySection
                                id="childrens-privacy"
                                title="Children's privacy"
                            >
                                <p>
                                    {COMPANY_NAME} is used by schools to manage records
                                    about students, many of whom are children. We take
                                    this seriously.
                                </p>
                                <ul>
                                    <li>
                                        Student records are created and controlled by the
                                        school. We do not knowingly collect information
                                        directly from children.
                                    </li>
                                    <li>
                                        Parents or guardians access their child's records
                                        only after the school links their account to that
                                        child.
                                    </li>
                                    <li>
                                        We do not use student data for advertising or
                                        profiling, and we do not sell student data.
                                    </li>
                                    <li>
                                        If you believe a child's information has been
                                        shared with us incorrectly, contact the school
                                        first, or email us at{" "}
                                        <a
                                            href={`mailto:${PRIVACY_EMAIL}`}
                                            className="font-medium text-primary hover:underline"
                                        >
                                            {PRIVACY_EMAIL}
                                        </a>{" "}
                                        and we'll work with the school to correct it.
                                    </li>
                                </ul>
                            </PolicySection>

                            <PolicySection id="how-we-use" title="How we use information">
                                <p>We use personal information to:</p>
                                <ul>
                                    <li>
                                        Provide the platform's features — student records,
                                        attendance, results, messaging, and the parent
                                        portal.
                                    </li>
                                    <li>Authenticate users and manage access to records.</li>
                                    <li>
                                        Maintain and improve the reliability and security
                                        of the platform.
                                    </li>
                                    <li>
                                        Respond to support requests, questions, and
                                        feedback.
                                    </li>
                                    <li>
                                        Send essential service notifications — for
                                        example, when results are published or a
                                        password reset is requested.
                                    </li>
                                    <li>
                                        Meet legal and regulatory obligations that apply
                                        to us.
                                    </li>
                                </ul>
                                <p>
                                    We do not sell personal information. We do not use
                                    student or parent information for advertising.
                                </p>
                            </PolicySection>

                            <PolicySection
                                id="legal-basis"
                                title="Legal basis for processing"
                            >
                                <p>
                                    Where applicable data protection law requires a legal
                                    basis, we rely on:
                                </p>
                                <ul>
                                    <li>
                                        <strong className="text-foreground">Contract</strong>{" "}
                                        — to provide the platform to schools that have
                                        engaged us.
                                    </li>
                                    <li>
                                        <strong className="text-foreground">Legitimate interests</strong>{" "}
                                        — to operate, secure, and improve the platform, and
                                        to respond to requests.
                                    </li>
                                    <li>
                                        <strong className="text-foreground">Legal obligation</strong>{" "}
                                        — where we are required to keep or disclose
                                        information by law.
                                    </li>
                                    <li>
                                        <strong className="text-foreground">Consent</strong>{" "}
                                        — where we ask for it explicitly, for example for
                                        optional communications.
                                    </li>
                                </ul>
                            </PolicySection>

                            <PolicySection
                                id="sharing"
                                title="When we share information"
                            >
                                <p>
                                    We do not sell personal information. We share it only
                                    in the following circumstances:
                                </p>
                                <ul>
                                    <li>
                                        <strong className="text-foreground">Within the school</strong>{" "}
                                        — school staff and linked parents see records
                                        according to the roles the school has assigned.
                                    </li>
                                    <li>
                                        <strong className="text-foreground">Service providers</strong>{" "}
                                        — we use trusted third parties for hosting,
                                        database services, email delivery, and error
                                        monitoring. These providers process data on our
                                        behalf under written agreements, and only as needed
                                        to provide their services.
                                    </li>
                                    <li>
                                        <strong className="text-foreground">Legal requirements</strong>{" "}
                                        — if we are required to disclose information by
                                        law, court order, or a valid regulatory request, we
                                        will do so to the extent required, and will notify
                                        the school where legally permitted.
                                    </li>
                                    <li>
                                        <strong className="text-foreground">Business changes</strong>{" "}
                                        — if {COMPANY_NAME} is involved in a merger or
                                        acquisition, information may be transferred as
                                        part of that transaction. We will notify affected
                                        schools beforehand and continue to protect the
                                        information under this policy.
                                    </li>
                                </ul>
                            </PolicySection>

                            <PolicySection id="data-security" title="How we protect data">
                                <p>
                                    We take the security of school data seriously. Our
                                    safeguards include:
                                </p>
                                <ul>
                                    <li>
                                        Encryption in transit (HTTPS/TLS) for all
                                        connections to the platform.
                                    </li>
                                    <li>
                                        Passwords stored using strong one-way hashing — we
                                        never store plain-text passwords.
                                    </li>
                                    <li>
                                        Role-based access controls so that users only see
                                        the information their role permits.
                                    </li>
                                    <li>
                                        Access to production systems limited to the
                                        minimum number of people who need it.
                                    </li>
                                    <li>
                                        Regular backups and monitoring to detect and
                                        respond to issues.
                                    </li>
                                </ul>
                                <p>
                                    No system is completely secure. If we become aware
                                    of a security incident affecting personal data, we
                                    will notify affected schools promptly and take
                                    steps to contain and address it.
                                </p>
                            </PolicySection>

                            <PolicySection id="data-retention" title="How long we keep data">
                                <p>
                                    We keep personal information for as long as the
                                    school's account is active, and afterwards only as
                                    long as needed for the purposes described in this
                                    policy.
                                </p>
                                <ul>
                                    <li>
                                        <strong className="text-foreground">Active accounts</strong>{" "}
                                        — data is retained while the school uses the
                                        platform.
                                    </li>
                                    <li>
                                        <strong className="text-foreground">After account closure</strong>{" "}
                                        — schools can request export of their data, after
                                        which we delete or anonymise it within a reasonable
                                        period, unless we are required to retain it by law.
                                    </li>
                                    <li>
                                        <strong className="text-foreground">Backups</strong>{" "}
                                        — deleted data may persist briefly in encrypted
                                        backups before being overwritten in the normal
                                        backup cycle.
                                    </li>
                                </ul>
                            </PolicySection>

                            <PolicySection id="your-rights" title="Your rights">
                                <p>
                                    Depending on where you live, you may have rights
                                    regarding your personal information. These can
                                    include the right to:
                                </p>
                                <ul>
                                    <li>Access the personal information we hold about you.</li>
                                    <li>Correct information that is inaccurate or incomplete.</li>
                                    <li>
                                        Request deletion of your information, subject to
                                        legal and operational requirements.
                                    </li>
                                    <li>Object to or restrict certain processing.</li>
                                    <li>Request a copy of your data in a portable format.</li>
                                    <li>Withdraw consent where processing is based on consent.</li>
                                </ul>
                                <p>
                                    Because schools control the records they enter, many
                                    requests — for example, correcting a student record
                                    or viewing a result card — should be directed to the
                                    school first. We will support schools in responding
                                    to such requests. For anything else, contact us at{" "}
                                    <a
                                        href={`mailto:${PRIVACY_EMAIL}`}
                                        className="font-medium text-primary hover:underline"
                                    >
                                        {PRIVACY_EMAIL}
                                    </a>
                                    .
                                </p>
                            </PolicySection>

                            <PolicySection id="cookies" title="Cookies and analytics">
                                <p>
                                    We use a small number of cookies and similar
                                    technologies to keep the platform working and to
                                    understand how it's used.
                                </p>
                                <ul>
                                    <li>
                                        <strong className="text-foreground">Essential cookies</strong>{" "}
                                        — required for login sessions and security. These
                                        cannot be turned off without breaking the platform.
                                    </li>
                                    <li>
                                        <strong className="text-foreground">Analytics cookies</strong>{" "}
                                        — help us understand which features are used and
                                        where issues occur. We use these to improve the
                                        product, not to advertise to you.
                                    </li>
                                </ul>
                                <p>
                                    You can control cookies through your browser
                                    settings. Disabling essential cookies may prevent
                                    parts of the platform from working.
                                </p>
                            </PolicySection>

                            <PolicySection
                                id="international"
                                title="International transfers"
                            >
                                <p>
                                    {COMPANY_NAME} is based in {COMPANY_LOCATION}. Some
                                    of our service providers may store or process data
                                    outside your country. Where this happens, we take
                                    steps to ensure the information continues to be
                                    protected in line with this policy and applicable
                                    law — for example, through contractual safeguards
                                    with those providers.
                                </p>
                            </PolicySection>

                            <PolicySection
                                id="changes"
                                title="Changes to this policy"
                            >
                                <p>
                                    We may update this policy as the platform evolves or
                                    as legal requirements change. When we make a
                                    substantive change, we will update the "Last
                                    updated" date at the top of this page and, where
                                    appropriate, notify schools by email.
                                </p>
                                <p>
                                    We encourage you to check this page occasionally to
                                    stay informed about how we protect your information.
                                </p>
                            </PolicySection>

                            <PolicySection id="contact" title="Contact us">
                                <p>
                                    If you have questions, concerns, or requests relating
                                    to this policy or your personal information, you can
                                    reach us at:
                                </p>

                                <div className="mt-4 rounded-xl border border-border bg-card p-5 not-prose">
                                    <p className="text-sm font-semibold text-foreground">
                                        {COMPANY_NAME}
                                    </p>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        {COMPANY_LOCATION}
                                    </p>
                                    <a
                                        href={`mailto:${PRIVACY_EMAIL}`}
                                        className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                                    >
                                        <Mail className="h-4 w-4" />
                                        {PRIVACY_EMAIL}
                                    </a>
                                    <p className="mt-2 text-xs text-muted-foreground">
                                        For general support, use{" "}
                                        <Link
                                            href="/contact"
                                            className="font-medium text-foreground underline underline-offset-2"
                                        >
                                            our contact page
                                        </Link>{" "}
                                        or email{" "}
                                        <a
                                            href={`mailto:${CONTACT_EMAIL}`}
                                            className="font-medium text-foreground underline underline-offset-2"
                                        >
                                            {CONTACT_EMAIL}
                                        </a>
                                        .
                                    </p>
                                </div>

                                <p className="mt-6 text-sm">
                                    <span className="font-medium text-foreground">
                                        Last updated:
                                    </span>{" "}
                                    {formatDate(LAST_UPDATED)}
                                </p>
                            </PolicySection>
                        </article>
                    </div>
                </section>

                {/* Related legal links */}
                <section className="border-t border-border bg-card py-12">
                    <div className="mx-auto max-w-4xl px-6">
                        <p className="text-sm text-muted-foreground">
                            Related pages:{" "}
                            <Link
                                href="/terms"
                                className="font-medium text-primary hover:underline"
                            >
                                Terms of Service
                            </Link>
                            {" · "}
                            <Link
                                href="/contact"
                                className="font-medium text-primary hover:underline"
                            >
                                Contact us
                            </Link>
                        </p>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}

function PolicySection({
    id,
    title,
    children,
}: {
    id: string
    title: string
    children: React.ReactNode
}) {
    return (
        <section id={id} className="scroll-mt-24">
            <h2 className="text-xl font-semibold text-foreground">{title}</h2>
            <div className="mt-3 space-y-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6 [&_a]:underline-offset-2">
                {children}
            </div>
        </section>
    )
}