import { Metadata } from "next"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FileText, Clock, Mail } from "lucide-react"

/**
 * LAST_UPDATED
 * ─────────────────────────────────────────────────────────────
 * Change this date whenever you make a substantive change to
 * these terms. Format: "YYYY-MM-DD".
 *
 * Deliberately hardcoded — NOT generated from `new Date()`.
 * Auto-generated dates drift on their own (e.g. every January)
 * even when nothing changed, which misleads users about when the
 * terms were last revised. Update by hand in the same commit as
 * the content change.
 */
const LAST_UPDATED = "2026-11-10"
const EFFECTIVE_DATE = "2026-11-10"
const COMPANY_NAME = "schoolPilot"
const COMPANY_LOCATION = "Nigeria"
const LEGAL_EMAIL = "legal@schoolpilot.app"
const SUPPORT_EMAIL = "support@schoolpilot.app"

export const metadata: Metadata = {
    title: "Terms of Service - schoolPilot",
    description:
        "The terms governing use of the schoolPilot school management platform, including acceptable use, data ownership, payments, and liability.",
}

function formatDate(iso: string) {
    return new Date(iso).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
    })
}

const sections = [
    { id: "agreement", title: "Agreement to these terms" },
    { id: "definitions", title: "Definitions" },
    { id: "the-service", title: "The service" },
    { id: "accounts", title: "Accounts and access" },
    { id: "acceptable-use", title: "Acceptable use" },
    { id: "school-data", title: "School data and ownership" },
    { id: "student-data", title: "Student and parent data" },
    { id: "payments", title: "Subscriptions and payment" },
    { id: "availability", title: "Availability and support" },
    { id: "ip", title: "Intellectual property" },
    { id: "third-party", title: "Third-party services" },
    { id: "termination", title: "Suspension and termination" },
    { id: "warranties", title: "Disclaimers" },
    { id: "liability", title: "Limitation of liability" },
    { id: "indemnity", title: "Indemnity" },
    { id: "changes", title: "Changes to these terms" },
    { id: "law", title: "Governing law and disputes" },
    { id: "contact", title: "Contact us" },
]

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-background">
            <Header />

            <main className="pt-16">
                {/* Hero */}
                <section className="border-b border-border">
                    <div className="mx-auto max-w-4xl px-6 py-16 md:py-20">
                        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-1.5 text-sm text-muted-foreground">
                            <FileText className="h-4 w-4" />
                            Legal
                        </div>

                        <h1 className="mt-6 text-4xl font-bold text-foreground md:text-5xl">
                            Terms of Service
                        </h1>

                        <p className="mt-4 max-w-5xl text-lg text-muted-foreground">
                            These terms govern your use of {COMPANY_NAME}. They
                            explain what you can expect from the platform, what we
                            expect from you, and how we work together when something
                            goes wrong.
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
                        <article className="max-w-none space-y-10 text-muted-foreground">
                            <TermsSection id="agreement" title="Agreement to these terms">
                                <p>
                                    These Terms of Service ("Terms") form a legal
                                    agreement between you and {COMPANY_NAME}{" "}
                                    ("we", "us", "our") governing your access to and use
                                    of the {COMPANY_NAME} platform, website, and related
                                    services (together, the "Service").
                                </p>
                                <p>
                                    By creating an account, accessing, or using the
                                    Service, you agree to these Terms. If you are
                                    accepting these Terms on behalf of a school or other
                                    organisation, you confirm that you have authority to
                                    bind that organisation, and "you" refers to that
                                    organisation.
                                </p>
                                <p>
                                    If you do not agree to these Terms, do not use the
                                    Service.
                                </p>
                            </TermsSection>

                            <TermsSection id="definitions" title="Definitions">
                                <ul>
                                    <li>
                                        <strong className="text-foreground">"School"</strong>{" "}
                                        — the educational institution that has registered
                                        to use the Service.
                                    </li>
                                    <li>
                                        <strong className="text-foreground">"Users"</strong>{" "}
                                        — individuals authorised by a School to access the
                                        Service, including administrators, staff, teachers,
                                        and parents or guardians.
                                    </li>
                                    <li>
                                        <strong className="text-foreground">"School Data"</strong>{" "}
                                        — information entered into the Service by or on
                                        behalf of a School, including student records,
                                        attendance, academic results, and communications.
                                    </li>
                                    <li>
                                        <strong className="text-foreground">"Subscription"</strong>{" "}
                                        — a paid plan that grants a School access to
                                        certain features of the Service for a defined
                                        period.
                                    </li>
                                </ul>
                            </TermsSection>

                            <TermsSection id="the-service" title="The service">
                                <p>
                                    {COMPANY_NAME} is a cloud-based school management
                                    platform that helps Schools manage student records,
                                    attendance, academic results, communication, and
                                    related administrative workflows.
                                </p>
                                <p>
                                    We may update, improve, or change features of the
                                    Service over time. Where a change materially reduces
                                    functionality a School is paying for, we will give
                                    reasonable notice.
                                </p>
                                <p>
                                    The Service is intended for use by Schools and their
                                    authorised Users. It is not intended for direct use
                                    by students.
                                </p>
                            </TermsSection>

                            <TermsSection id="accounts" title="Accounts and access">
                                <ul>
                                    <li>
                                        A School is responsible for creating and managing
                                        user accounts for its staff, teachers, and parents.
                                    </li>
                                    <li>
                                        Each User must keep their login credentials
                                        confidential and is responsible for activity under
                                        their account.
                                    </li>
                                    <li>
                                        A School must promptly notify us of any suspected
                                        unauthorised access to its account or to any User
                                        account it manages.
                                    </li>
                                    <li>
                                        We may suspend or restrict access to an account
                                        where we reasonably believe it is being used in
                                        violation of these Terms, or where necessary to
                                        protect the Service or its users.
                                    </li>
                                </ul>
                            </TermsSection>

                            <TermsSection id="acceptable-use" title="Acceptable use">
                                <p>You agree not to:</p>
                                <ul>
                                    <li>
                                        Use the Service in violation of any applicable law
                                        or regulation.
                                    </li>
                                    <li>
                                        Upload or enter content that is unlawful,
                                        defamatory, harassing, or infringes the rights of
                                        others.
                                    </li>
                                    <li>
                                        Attempt to gain unauthorised access to the Service,
                                        other accounts, or our systems.
                                    </li>
                                    <li>
                                        Interfere with the operation of the Service,
                                        including through automated scraping, denial of
                                        service attacks, or the introduction of malicious
                                        code.
                                    </li>
                                    <li>
                                        Reverse engineer, decompile, or attempt to extract
                                        the source code of the Service, except where
                                        permitted by law.
                                    </li>
                                    <li>
                                        Resell, sublicense, or provide access to the
                                        Service to third parties except as expressly
                                        permitted by us.
                                    </li>
                                </ul>
                            </TermsSection>

                            <TermsSection id="school-data" title="School data and ownership">
                                <p>
                                    <strong className="text-foreground">
                                        The School owns its School Data.
                                    </strong>{" "}
                                    We do not claim ownership of the records, results,
                                    attendance information, or communications a School
                                    enters into the Service.
                                </p>
                                <p>
                                    The School grants us a limited licence to host,
                                    store, process, and display School Data solely to
                                    provide the Service and as described in our{" "}
                                    <Link
                                        href="/privacy"
                                        className="font-medium text-primary hover:underline"
                                    >
                                        Privacy Policy
                                    </Link>
                                    .
                                </p>
                                <p>
                                    On request, and within a reasonable period after an
                                    account is closed, we will provide a School with an
                                    export of its School Data in a commonly used format.
                                    After that export window, we may delete School Data
                                    in accordance with our retention practices, unless
                                    we are required to retain it by law.
                                </p>
                            </TermsSection>

                            <TermsSection
                                id="student-data"
                                title="Student and parent data"
                            >
                                <p>
                                    Schools are responsible for:
                                </p>
                                <ul>
                                    <li>
                                        Ensuring they have the appropriate authority and
                                        consents to enter student and parent information
                                        into the Service.
                                    </li>
                                    <li>
                                        Controlling which Users can access which records,
                                        using the roles and permissions provided.
                                    </li>
                                    <li>
                                        Responding to requests from parents or guardians
                                        relating to their child's records, with our support
                                        where needed.
                                    </li>
                                </ul>
                                <p>
                                    We process student and parent information as a data
                                    processor on behalf of the School, as described in
                                    our{" "}
                                    <Link
                                        href="/privacy"
                                        className="font-medium text-primary hover:underline"
                                    >
                                        Privacy Policy
                                    </Link>
                                    .
                                </p>
                            </TermsSection>

                            <TermsSection
                                id="payments"
                                title="Subscriptions and payment"
                            >
                                <p>
                                    Certain features of the Service require a paid
                                    Subscription. Subscription fees, billing periods, and
                                    any applicable taxes will be communicated to the
                                    School before a Subscription begins.
                                </p>
                                <ul>
                                    <li>
                                        <strong className="text-foreground">Billing</strong>{" "}
                                        — Subscriptions renew for the period selected
                                        unless cancelled before the renewal date.
                                    </li>
                                    <li>
                                        <strong className="text-foreground">Cancellation</strong>{" "}
                                        — A School may cancel a Subscription at any time.
                                        Access continues until the end of the current paid
                                        period; we do not automatically pro-rate partial
                                        periods.
                                    </li>
                                    <li>
                                        <strong className="text-foreground">Refunds</strong>{" "}
                                        — If you believe you have been charged in error,
                                        contact us within 14 days of the charge and we will
                                        review it. Where a refund is appropriate — for
                                        example, a duplicate charge or a service failure —
                                        we will issue it to the original payment method.
                                    </li>
                                    <li>
                                        <strong className="text-foreground">Price changes</strong>{" "}
                                        — We will give existing Schools at least 30 days'
                                        notice before any increase in Subscription fees.
                                    </li>
                                </ul>
                            </TermsSection>

                            <TermsSection
                                id="availability"
                                title="Availability and support"
                            >
                                <p>
                                    We aim to keep the Service available and reliable,
                                    but we do not currently offer a formal uptime
                                    guarantee or service-level agreement (SLA). Planned
                                    maintenance and occasional interruptions may affect
                                    availability.
                                </p>
                                <p>
                                    Support is available by email at{" "}
                                    <a
                                        href={`mailto:${SUPPORT_EMAIL}`}
                                        className="font-medium text-primary hover:underline"
                                    >
                                        {SUPPORT_EMAIL}
                                    </a>
                                    . We aim to respond within 1–2 business days. Any
                                    future SLA offered to a School will be set out
                                    separately in writing.
                                </p>
                            </TermsSection>

                            <TermsSection id="ip" title="Intellectual property">
                                <p>
                                    The Service — including its software, design, brand,
                                    and documentation — is owned by {COMPANY_NAME} and
                                    its licensors. These Terms do not transfer any
                                    intellectual property rights to you, except for the
                                    limited right to use the Service as described here.
                                </p>
                                <p>
                                    Feedback you provide about the Service may be used by
                                    us to improve the product without obligation to you,
                                    provided we do not publicly identify you as the
                                    source without your permission.
                                </p>
                            </TermsSection>

                            <TermsSection id="third-party" title="Third-party services">
                                <p>
                                    The Service may rely on third-party providers — for
                                    example, for hosting, email delivery, or error
                                    monitoring. We select these providers carefully and
                                    require them to protect data consistently with our{" "}
                                    <Link
                                        href="/privacy"
                                        className="font-medium text-primary hover:underline"
                                    >
                                        Privacy Policy
                                    </Link>
                                    .
                                </p>
                                <p>
                                    If the Service integrates with a third-party tool
                                    chosen by a School, that School's use of the
                                    third-party tool is governed by that provider's own
                                    terms.
                                </p>
                            </TermsSection>

                            <TermsSection
                                id="termination"
                                title="Suspension and termination"
                            >
                                <ul>
                                    <li>
                                        <strong className="text-foreground">By the School</strong>{" "}
                                        — A School may stop using the Service and close its
                                        account at any time, subject to any outstanding
                                        Subscription fees.
                                    </li>
                                    <li>
                                        <strong className="text-foreground">By us</strong>{" "}
                                        — We may suspend or terminate access where a School
                                        or User materially breaches these Terms, uses the
                                        Service unlawfully, or where necessary to protect
                                        the Service or its users. Where reasonable, we will
                                        give notice and an opportunity to remedy the
                                        issue.
                                    </li>
                                    <li>
                                        <strong className="text-foreground">Effect</strong>{" "}
                                        — On termination, the School's right to use the
                                        Service ends. We will make School Data available
                                        for export for a reasonable period, as described
                                        above, after which it may be deleted.
                                    </li>
                                </ul>
                            </TermsSection>

                            <TermsSection id="warranties" title="Disclaimers">
                                <p>
                                    The Service is provided "as is" and "as available".
                                    To the extent permitted by law, we disclaim all
                                    warranties, express or implied, including warranties
                                    of merchantability, fitness for a particular
                                    purpose, and non-infringement.
                                </p>
                                <p>
                                    We do not warrant that the Service will be
                                    uninterrupted, error-free, or entirely free of
                                    inaccuracies. Schools are responsible for reviewing
                                    data — including academic results — before
                                    publishing it to parents or relying on it for
                                    official purposes.
                                </p>
                                <p>
                                    Nothing in these Terms limits any rights you have
                                    under mandatory consumer protection law.
                                </p>
                            </TermsSection>

                            <TermsSection id="liability" title="Limitation of liability">
                                <p>
                                    To the extent permitted by law, {COMPANY_NAME} will
                                    not be liable for any indirect, incidental, special,
                                    consequential, or punitive damages, or for any loss
                                    of profits, revenue, data, or goodwill, arising out
                                    of or in connection with your use of the Service.
                                </p>
                                <p>
                                    Our total aggregate liability to a School for any
                                    claim arising out of or in connection with these
                                    Terms or the Service is limited to the total
                                    Subscription fees paid by that School to us in the
                                    12 months preceding the event giving rise to the
                                    claim.
                                </p>
                                <p>
                                    Nothing in these Terms excludes or limits our
                                    liability for fraud, wilful misconduct, death or
                                    personal injury caused by our negligence, or any
                                    other liability that cannot be lawfully excluded.
                                </p>
                            </TermsSection>

                            <TermsSection id="indemnity" title="Indemnity">
                                <p>
                                    To the extent permitted by law, you agree to
                                    indemnify and hold harmless {COMPANY_NAME} from
                                    claims, damages, or costs (including reasonable
                                    legal fees) arising out of your breach of these
                                    Terms, your misuse of the Service, or your violation
                                    of any law or third-party right.
                                </p>
                            </TermsSection>

                            <TermsSection id="changes" title="Changes to these terms">
                                <p>
                                    We may update these Terms as the Service evolves or
                                    as legal requirements change. When we make a
                                    substantive change, we will update the "Last
                                    updated" date at the top of this page and, where
                                    appropriate, notify Schools by email.
                                </p>
                                <p>
                                    If you continue to use the Service after updated
                                    Terms take effect, you accept the updated Terms.
                                    If you do not agree, you may stop using the Service
                                    and close your account.
                                </p>
                            </TermsSection>

                            <TermsSection
                                id="law"
                                title="Governing law and disputes"
                            >
                                <p>
                                    These Terms are governed by the laws of the Federal
                                    Republic of Nigeria, without regard to its
                                    conflict-of-laws principles.
                                </p>
                                <p>
                                    We ask that you contact us first at{" "}
                                    <a
                                        href={`mailto:${LEGAL_EMAIL}`}
                                        className="font-medium text-primary hover:underline"
                                    >
                                        {LEGAL_EMAIL}
                                    </a>{" "}
                                    so we can try to resolve any dispute informally.
                                    Where a dispute cannot be resolved informally, the
                                    courts of {COMPANY_LOCATION} will have jurisdiction,
                                    unless mandatory local law provides otherwise.
                                </p>
                            </TermsSection>

                            <TermsSection id="contact" title="Contact us">
                                <p>
                                    If you have questions about these Terms, contact us
                                    at:
                                </p>

                                <div className="mt-4 rounded-xl border border-border bg-card p-5 not-prose">
                                    <p className="text-sm font-semibold text-foreground">
                                        {COMPANY_NAME}
                                    </p>
                                    <p className="mt-1 text-sm text-muted-foreground">
                                        {COMPANY_LOCATION}
                                    </p>
                                    <a
                                        href={`mailto:${LEGAL_EMAIL}`}
                                        className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
                                    >
                                        <Mail className="h-4 w-4" />
                                        {LEGAL_EMAIL}
                                    </a>
                                    <p className="mt-2 text-xs text-muted-foreground">
                                        For support questions, email{" "}
                                        <a
                                            href={`mailto:${SUPPORT_EMAIL}`}
                                            className="font-medium text-foreground underline underline-offset-2"
                                        >
                                            {SUPPORT_EMAIL}
                                        </a>{" "}
                                        or use{" "}
                                        <Link
                                            href="/contact"
                                            className="font-medium text-foreground underline underline-offset-2"
                                        >
                                            our contact page
                                        </Link>
                                        .
                                    </p>
                                </div>

                                <p className="mt-6 text-sm">
                                    <span className="font-medium text-foreground">
                                        Last updated:
                                    </span>{" "}
                                    {formatDate(LAST_UPDATED)}
                                </p>
                            </TermsSection>
                        </article>
                    </div>
                </section>

                {/* Related legal links */}
                <section className="border-t border-border bg-card py-12">
                    <div className="mx-auto max-w-4xl px-6">
                        <p className="text-sm text-muted-foreground">
                            Related pages:{" "}
                            <Link
                                href="/privacy"
                                className="font-medium text-primary hover:underline"
                            >
                                Privacy Policy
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

function TermsSection({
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