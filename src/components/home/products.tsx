import { motion, type Variants } from 'framer-motion';
import { ArrowUpRight, BadgeCheck, ShoppingCart, Star } from 'lucide-react';

type Product = {
  name: string;
  tagline: string;
  description: string;
  price: string;
  originalPrice?: string;
  badge: string;
  rating: string;
  image: string;
  gradient: string;
  features: string[];
};

const products: Product[] = [
  {
    name: 'Vahan QR Classic',
    tagline: 'Daily commuter essential for hatchbacks & sedans.',
    description:
      'NGF132 smart parking tag finished in matte acrylic with a crisp print that stays vibrant even in harsh sunlight.',
    price: '₹499',
    originalPrice: '₹699',
    badge: 'Most Loved',
    rating: '4.9/5 rating',
    image: '/images/product/car-qr.png',
    gradient: 'from-sky-500/80 via-sky-400/40 to-transparent',
    features: [
      'Scratch & fade resistant exterior',
      'Comes with premium dual-lock mounting kit',
      'Lifetime QR configuration updates',
    ],
  },
  {
    name: 'Vahan QR Moto',
    tagline: 'Lightweight, wind-tested tag tuned for bikes.',
    description:
      'Same NGF132 security layer, now with curved edges and reflective inks that pop even on night rides.',
    price: '₹699',
    originalPrice: '₹899',
    badge: 'Rider Favorite',
    rating: '4.8/5 rating',
    image: '/images/product/bike-qr.png',
    gradient: 'from-rose-500/80 via-orange-400/40 to-transparent',
    features: [
      'Featherlight adhesive plate',
      'UV & rain protection tested on 10K km',
      'Includes crash-safe frame adaptor',
    ],
  },
  {
    name: 'Vahan QR Luxe',
    tagline: 'Mirror-polished finish for premium cars & fleets.',
    description:
      'Dual-layer QR with anti-counterfeit micro texture and NFC tap-to-connect for guests who hate scanning.',
    price: '₹999',
    badge: 'New Launch',
    rating: '5.0/5 rating',
    image: '/images/product/qr.png',
    gradient: 'from-violet-500/80 via-indigo-400/40 to-transparent',
    features: [
      'QR + NFC dual connectivity',
      'Laser-etched personalization included',
      'Complimentary concierge setup',
    ],
  },
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: 'easeOut',
    },
  }),
};

interface ProductsPageProps {
  noheader?: boolean;
}

function ProductsPage({ noheader = false }: ProductsPageProps) {
  return (
    <section className="relative w-full bg-gradient-to-b from-slate-50 via-white to-white text-gray-800 pt-16 sm:py-16 overflow-hidden">
      <div className="absolute inset-x-0 -top-32 h-[420px] bg-gradient-to-b from-blue-200/40 via-blue-100/30 to-transparent blur-3xl opacity-70" />
      <div className="absolute -bottom-40 right-1/2 translate-x-1/2 w-[900px] h-[900px] bg-blue-300/20 rounded-full blur-[220px]" />
      <div className="relative container-custom">
        <div className="px-4 pb-14">
          {!noheader && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-center mb-16 sm:mb-24"
            >
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.3em] text-blue-500 uppercase">
                <span className="h-1 w-8 rounded-full bg-blue-500" />
                Genuine NGF132
              </p>
              <h1 className="mt-6 text-3xl md:text-5xl font-bold leading-tight text-gray-900">
                Pick the Vahan QR that matches your ride
              </h1>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto mt-4">
                Premium tags with encrypted QR + NFC that help strangers reach you instantly without
                exposing your number.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm font-semibold">
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-4 py-2 text-blue-700">
                  <BadgeCheck size={16} /> 30,000+ installs
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-emerald-700">
                  Free shipping from ₹499
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-gray-700">
                  7-day replacement guarantee
                </span>
              </div>
            </motion.div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, i) => (
              <motion.div
                key={product.name}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.4 }}
                variants={cardVariants}
                className="relative bg-white/80 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/60 shadow-[0_20px_60px_rgba(15,23,42,0.08)] flex flex-col group"
              >
                <div className="relative h-64 bg-gradient-to-br from-slate-100 via-white to-slate-50 flex items-center justify-center p-8">
                  <div
                    className={`absolute inset-5 rounded-3xl bg-gradient-to-br ${product.gradient} blur-3xl opacity-70 transition-opacity duration-500 group-hover:opacity-90`}
                  />
                  <div className="absolute top-6 left-6 inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-gray-700">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    {product.badge}
                  </div>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="relative max-h-full pt-10 object-contain drop-shadow-2xl transition-transform duration-500 group-hover:-translate-y-1"
                  />
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <div className="flex items-center gap-2 text-sm text-amber-600 font-semibold">
                    <Star size={16} className="fill-amber-500 text-amber-500" />
                    {product.rating}
                  </div>
                  <h3 className="mt-2 text-2xl font-bold text-gray-900">{product.name}</h3>
                  <p className="text-blue-600 text-sm font-semibold mt-1">{product.tagline}</p>
                  <p className="mt-3 text-gray-600 leading-relaxed">{product.description}</p>
                  <ul className="mt-6 space-y-3 text-sm text-gray-700">
                    {product.features.map((feature) => (
                      <li key={`${product.name}-${feature}`} className="flex items-start gap-2">
                        <BadgeCheck size={16} className="mt-0.5 text-emerald-500" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 flex flex-col md:flex-row gap-4 md:gap-0 md:items-end justify-between">
                    <div>
                      <span className="text-sm text-gray-500">Starting at</span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-gray-900">{product.price}</span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-400 line-through">
                            {product.originalPrice}
                          </span>
                        )}
                      </div>
                    </div>
                    <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-all duration-300 hover:shadow-indigo-600/40">
                      <ShoppingCart size={18} />
                      Add to cart
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 md:mt-24 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="md:col-span-2 rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white p-10 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.22),_transparent_55%)]" />
              <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                <div className="w-[70%]">
                  <p className="text-xs font-semibold tracking-[0.4em] uppercase text-white/70">
                    Need custom tags?
                  </p>
                  <h3 className="mt-4 text-3xl font-semibold">
                    Bulk, fleet or society onboarding in 48 hours.
                  </h3>
                  <p className="mt-2 text-white/80 max-w-xl">
                    Personalize tags with your logo, society seal, or vehicle numbers and get
                    concierge onboarding for every resident.
                  </p>
                </div>
                <button className="inline-flex items-center justify-center gap-2 rounded-full bg-white/15 px-6 py-3 text-white font-semibold backdrop-blur transition-all duration-300 hover:bg-white/25">
                  Talk to team
                  <ArrowUpRight size={18} />
                </button>
              </div>
            </div>
            <div className="rounded-3xl border border-gray-100 bg-white/80 p-8 shadow-[0_25px_60px_rgba(15,23,42,0.08)]">
              <p className="text-sm font-semibold text-blue-600">Peace of mind stats</p>
              <h4 className="mt-4 text-3xl font-bold text-gray-900">
                98% calls resolved under 1 min
              </h4>
              <p className="mt-3 text-gray-600">
                Owners respond instantly because your number stays private while Good Samaritans
                still reach you.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4 text-center">
                <div>
                  <p className="text-3xl font-bold text-gray-900">24x7</p>
                  <p className="text-xs text-gray-500">Smart IVR support</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-900">150+</p>
                  <p className="text-xs text-gray-500">Cities protected</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductsPage;
