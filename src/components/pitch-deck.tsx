import type { CreatorProfile } from "../lib/types";

type PitchDeckProps = {
  profile: CreatorProfile;
  brandName?: string; // who this deck is for (optional)
  intro?: string; // the personalized opening (optional)
};

export default function PitchDeck({ profile, brandName, intro }: PitchDeckProps) {
  return (
    <div className="bg-white border rounded-2xl overflow-hidden shadow-sm">
      {/* Header */}
      <div className="bg-pink-100 p-8">
        {brandName && (
          <p className="text-xs uppercase tracking-widest text-pink-500 mb-2">
            Prepared for {brandName}
          </p>
        )}
        <h2 className="text-3xl font-bold text-pink-700">{profile.name}</h2>
        <p className="text-pink-500 font-medium">{profile.handle}</p>
        <p className="text-sm text-gray-600 mt-1">{profile.tagline}</p>
      </div>

      <div className="p-8 flex flex-col gap-8">
        {/* Personalized intro (only if provided) */}
        {intro && (
          <p className="text-gray-700 whitespace-pre-wrap border-l-4 border-pink-300 pl-4">
            {intro}
          </p>
        )}

        {/* Bio */}
        <section>
          <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-2">
            About
          </h3>
          <p className="text-gray-700">{profile.bio}</p>
        </section>

        {/* Stats */}
        <section>
          <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-3">
            Stats &amp; demographics
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {profile.highlights.map((h) => (
              <div key={h.label} className="bg-pink-50 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-pink-700">{h.value}</p>
                <p className="text-xs text-gray-500">{h.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Pricing */}
        <section>
          <h3 className="text-xs uppercase tracking-widest text-gray-400 mb-3">
            Price list
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profile.packages.map((pkg) => (
              <div key={pkg.platform} className="border rounded-lg p-4">
                <p className="font-semibold mb-2">{pkg.platform}</p>
                <ul className="flex flex-col gap-1">
                  {pkg.items.map((item) => (
                    <li
                      key={item.label}
                      className="flex justify-between text-sm text-gray-600"
                    >
                      <span>{item.label}</span>
                      <span className="font-medium">{item.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="border-t pt-4 text-sm text-gray-500 flex flex-wrap gap-x-6 gap-y-1">
          <span>{profile.contact.email}</span>
          <span>{profile.contact.phone}</span>
          <span>{profile.contact.website}</span>
        </section>
      </div>
    </div>
  );
}
