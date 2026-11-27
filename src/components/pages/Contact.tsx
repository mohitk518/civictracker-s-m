import { motion } from "framer-motion";
import { MessageSquareWarning, Search, HelpCircle, Github } from "lucide-react";
import Layout from "@/components/Layout";
import { useLanguage } from "@/contexts/LanguageContext";
import { useUiText } from "@/hooks/useUiText";
import { Link } from "@/lib/router-compat";

const REPO_ISSUES = "https://github.com/mohitk518/civictracker-s-m/issues";

const Contact = () => {
  const { t } = useLanguage();
  const tx = useUiText();

  const options = [
    {
      icon: MessageSquareWarning,
      title: tx("Report a civic problem"),
      text: tx("Garbage, potholes, water, streetlights — file it with photo and location."),
      to: "/",
    },
    {
      icon: Search,
      title: tx("Track your complaint"),
      text: tx("Search by complaint ID or browse the public feed."),
      to: "/complaints",
    },
    {
      icon: HelpCircle,
      title: tx("Common questions"),
      text: tx("How routing, deadlines and photo proof work."),
      to: "/faq",
    },
  ];

  return (
    <Layout>
      <div className="container py-12 md:py-16 max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
            {t("contact.title")}
          </h1>
          <p className="text-muted-foreground mb-8">{t("contact.subtitle")}</p>
        </motion.div>

        <div className="grid gap-3">
          {options.map((o) => (
            <Link
              key={o.to}
              to={o.to}
              className="flex items-start gap-3 rounded-xl border bg-card p-4 hover:bg-muted/50 transition-colors"
            >
              <o.icon className="h-5 w-5 mt-0.5 text-primary shrink-0" />
              <div>
                <p className="font-semibold text-foreground">{o.title}</p>
                <p className="text-sm text-muted-foreground">{o.text}</p>
              </div>
            </Link>
          ))}
          <a
            href={REPO_ISSUES}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3 rounded-xl border bg-card p-4 hover:bg-muted/50 transition-colors"
          >
            <Github className="h-5 w-5 mt-0.5 text-primary shrink-0" />
            <div>
              <p className="font-semibold text-foreground">{tx("Feedback or a bug in the app")}</p>
              <p className="text-sm text-muted-foreground">
                {tx("Open an issue on our GitHub page. Please do not post personal details there.")}
              </p>
            </div>
          </a>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;
