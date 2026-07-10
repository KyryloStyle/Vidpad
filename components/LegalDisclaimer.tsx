type LegalDisclaimerProps = {
  variant: "footer" | "article";
};

export function LegalDisclaimer({ variant }: LegalDisclaimerProps) {
  if (variant === "footer") {
    return (
      <p className="text-center text-xs text-gray-400">
        <span className="font-semibold text-gray-500">Not legal advice:</span> Everything on
        vidpad.dev is educational information, not legal advice. For decisions about your specific
        situation, consult a qualified legal professional.
      </p>
    );
  }

  return (
    <div className="mb-10 rounded-xl border border-gray-200 bg-gray-50/50 px-5 py-4">
      <p className="text-sm leading-relaxed text-gray-500">
        <span className="font-semibold text-gray-700">Not legal advice.</span> This article is
        educational information written by a founder, not a lawyer. It cites official sources so
        you can verify every claim yourself — but for decisions about your specific business,
        consult a qualified legal professional.
      </p>
    </div>
  );
}
