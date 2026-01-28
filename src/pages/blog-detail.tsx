import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

// Demo blog data
const blogPosts: Record<
  number,
  {
    id: number;
    title: string;
    content: string;
    author: string;
    date: string;
    category: string;
    image: string;
    readTime: string;
  }
> = {
  1: {
    id: 1,
    title: 'How Vehicle QR Tags Are Revolutionizing Parking Management',
    content: `
      <p class="mb-6 text-lg text-[#4C4C4C] leading-relaxed">
        Parking management has always been a challenge in urban environments. From residential complexes to commercial spaces, 
        the need for efficient communication between vehicle owners and property managers is more critical than ever. 
        Vehicle QR tags are emerging as a game-changing solution that bridges this gap seamlessly.
      </p>
      
      <h2 class="text-2xl font-semibold text-[#0D1B4C] mb-4 mt-8">The Problem with Traditional Parking</h2>
      <p class="mb-6 text-[#4C4C4C] leading-relaxed">
        Traditional parking management systems rely on physical contact methods or exposed phone numbers. This creates several issues:
      </p>
      <ul class="list-disc list-inside mb-6 space-y-2 text-[#4C4C4C]">
        <li>Privacy concerns with exposed contact information</li>
        <li>Delayed response times during emergencies</li>
        <li>Difficulty in tracking vehicle entry and exit</li>
        <li>Lack of centralized communication system</li>
      </ul>
      
      <h2 class="text-2xl font-semibold text-[#0D1B4C] mb-4 mt-8">How QR Tags Solve These Challenges</h2>
      <p class="mb-6 text-[#4C4C4C] leading-relaxed">
        Vehicle QR tags provide a comprehensive solution that addresses all these pain points. When someone scans the QR code, 
        they can contact the vehicle owner through masked calls, SMS, or WhatsApp without ever seeing the actual phone number.
      </p>
      
      <h2 class="text-2xl font-semibold text-[#0D1B4C] mb-4 mt-8">Benefits for Property Managers</h2>
      <p class="mb-6 text-[#4C4C4C] leading-relaxed">
        For residential welfare associations (RWAs) and property managers, QR tags offer:
      </p>
      <ul class="list-disc list-inside mb-6 space-y-2 text-[#4C4C4C]">
        <li>Automated vehicle entry and exit logs</li>
        <li>Quick resolution of parking disputes</li>
        <li>Better security and access control</li>
        <li>Reduced administrative overhead</li>
      </ul>
      
      <h2 class="text-2xl font-semibold text-[#0D1B4C] mb-4 mt-8">The Future of Smart Parking</h2>
      <p class="mb-6 text-[#4C4C4C] leading-relaxed">
        As cities become smarter and more connected, vehicle QR tags represent the next step in parking management evolution. 
        They combine privacy, convenience, and efficiency in a single, durable solution that works in all weather conditions.
      </p>
      
      <p class="mb-6 text-[#4C4C4C] leading-relaxed">
        Whether you're managing a residential complex, commercial parking lot, or corporate fleet, vehicle QR tags provide 
        the foundation for a more connected and responsive parking ecosystem.
      </p>
    `,
    author: 'VahanQr Team',
    date: '2024-01-15',
    category: 'Technology',
    image: '/images/blog/blog-1.jpg',
    readTime: '5 min read',
  },
  2: {
    id: 2,
    title: 'Privacy First: How Masked Calls Protect Your Personal Information',
    content: `
      <p class="mb-6 text-lg text-[#4C4C4C] leading-relaxed">
        In an era where personal data privacy is paramount, MeraVaahan's vehicle QR tags prioritize your security 
        through innovative masked calling technology. This feature ensures that your phone number remains completely 
        private while enabling seamless communication.
      </p>
      
      <h2 class="text-2xl font-semibold text-[#0D1B4C] mb-4 mt-8">Understanding Masked Calls</h2>
      <p class="mb-6 text-[#4C4C4C] leading-relaxed">
        Masked calls work by routing communication through a secure intermediary system. When someone scans your QR tag 
        and chooses to call, they dial a temporary number that connects to your actual phone number without revealing it.
      </p>
      
      <h2 class="text-2xl font-semibold text-[#0D1B4C] mb-4 mt-8">Why Privacy Matters</h2>
      <p class="mb-6 text-[#4C4C4C] leading-relaxed">
        Your phone number is a gateway to your personal information. By keeping it private, you protect yourself from:
      </p>
      <ul class="list-disc list-inside mb-6 space-y-2 text-[#4C4C4C]">
        <li>Unwanted spam calls and messages</li>
        <li>Potential identity theft attempts</li>
        <li>Harassment or stalking</li>
        <li>Data mining and profiling</li>
      </ul>
      
      <h2 class="text-2xl font-semibold text-[#0D1B4C] mb-4 mt-8">How It Works</h2>
      <p class="mb-6 text-[#4C4C4C] leading-relaxed">
        The process is simple and secure. When someone scans your QR tag, they see options to contact you via masked call, 
        SMS, or WhatsApp. All communication routes through our secure system, ensuring your number stays protected.
      </p>
    `,
    author: 'VahanQr Team',
    date: '2024-01-10',
    category: 'Privacy',
    image: '/images/blog/blog-2.jpg',
    readTime: '4 min read',
  },
  3: {
    id: 3,
    title: 'The Future of Smart Parking: Integrating QR Technology',
    content: `
      <p class="mb-6 text-lg text-[#4C4C4C] leading-relaxed">
        Smart parking solutions are transforming urban mobility, and QR technology is at the forefront of this revolution. 
        As cities become more connected, the integration of QR tags into parking infrastructure offers unprecedented benefits.
      </p>
      
      <h2 class="text-2xl font-semibold text-[#0D1B4C] mb-4 mt-8">The Evolution of Parking Technology</h2>
      <p class="mb-6 text-[#4C4C4C] leading-relaxed">
        From manual ticketing to automated systems, parking management has come a long way. QR technology represents the 
        next logical step, combining accessibility, affordability, and advanced features.
      </p>
      
      <h2 class="text-2xl font-semibold text-[#0D1B4C] mb-4 mt-8">Integration Possibilities</h2>
      <p class="mb-6 text-[#4C4C4C] leading-relaxed">
        QR tags can integrate with various smart city systems, including traffic management, security systems, and 
        mobile applications, creating a comprehensive parking ecosystem.
      </p>
    `,
    author: 'VahanQr Team',
    date: '2024-01-05',
    category: 'Innovation',
    image: '/images/blog/blog-3.jpg',
    readTime: '6 min read',
  },
  4: {
    id: 4,
    title: 'Emergency Response: How QR Tags Save Time in Critical Situations',
    content: `
      <p class="mb-6 text-lg text-[#4C4C4C] leading-relaxed">
        In emergency situations, every second counts. Vehicle QR tags have proven to be invaluable tools for rapid response, 
        enabling quick communication when traditional methods fail or are too slow.
      </p>
      
      <h2 class="text-2xl font-semibold text-[#0D1B4C] mb-4 mt-8">Real-World Impact</h2>
      <p class="mb-6 text-[#4C4C4C] leading-relaxed">
        From medical emergencies to vehicle breakdowns, QR tags have facilitated faster response times and better outcomes 
        in numerous situations across India.
      </p>
    `,
    author: 'VahanQr Team',
    date: '2023-12-28',
    category: 'Safety',
    image: '/images/blog/blog-4.jpg',
    readTime: '7 min read',
  },
  5: {
    id: 5,
    title: 'Community Management Made Easy: QR Tags for RWAs and Societies',
    content: `
      <p class="mb-6 text-lg text-[#4C4C4C] leading-relaxed">
        Residential welfare associations and housing societies are discovering the transformative power of vehicle QR tags 
        in managing their communities more effectively.
      </p>
      
      <h2 class="text-2xl font-semibold text-[#0D1B4C] mb-4 mt-8">Streamlined Operations</h2>
      <p class="mb-6 text-[#4C4C4C] leading-relaxed">
        QR tags automate vehicle entry and exit logging, reducing manual work and improving accuracy in record-keeping.
      </p>
    `,
    author: 'VahanQr Team',
    date: '2023-12-20',
    category: 'Community',
    image: '/images/blog/blog-5.jpg',
    readTime: '5 min read',
  },
  6: {
    id: 6,
    title: 'Weather-Resistant Design: Built for Indian Conditions',
    content: `
      <p class="mb-6 text-lg text-[#4C4C4C] leading-relaxed">
        India's diverse climate presents unique challenges for vehicle accessories. From scorching summer heat to heavy 
        monsoon rains, products must be built to last. Our QR tags are designed specifically for these conditions.
      </p>
      
      <h2 class="text-2xl font-semibold text-[#0D1B4C] mb-4 mt-8">Durability Testing</h2>
      <p class="mb-6 text-[#4C4C4C] leading-relaxed">
        Every QR tag undergoes rigorous testing to ensure it can withstand extreme temperatures, UV exposure, and water 
        resistance while maintaining readability and functionality.
      </p>
    `,
    author: 'VahanQr Team',
    date: '2023-12-15',
    category: 'Product',
    image: '/images/blog/blog-6.jpg',
    readTime: '4 min read',
  },
};

const BlogDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const post = id ? blogPosts[parseInt(id, 10)] : null;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (!post) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-semibold text-[#0D1B4C] mb-4">Blog Post Not Found</h1>
          <Link
            to="/blog"
            className="text-[#004BFF] hover:underline inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#E7F0FF] to-white pt-32 pb-12 sm:pt-40 sm:pb-16">
        <div className="container-custom px-4 sm:px-6">
          {/* Back Button */}
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-[#004BFF] hover:text-[#0033CC] transition-colors mb-8 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Blog</span>
          </Link>

          {/* Category and Read Time */}
          <div className="flex items-center gap-4 mb-4">
            <span className="px-4 py-2 rounded-full bg-[#004BFF] text-white font-medium text-sm">
              {post.category}
            </span>
            <span className="text-[#6B7280] text-sm">{post.readTime}</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D1B4C] leading-tight mb-6">
            {post.title}
          </h1>

          {/* Author and Date */}
          <div className="flex items-center gap-4 text-[#6B7280]">
            <span className="font-medium">{post.author}</span>
            <span>•</span>
            <span>{formatDate(post.date)}</span>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container-custom py-12 sm:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* add Featured Image in this container */}
          <div className="relative h-64 sm:h-80 lg:h-96 rounded-[32px] overflow-hidden bg-gradient-to-br from-[#E7F0FF] to-white mb-12 flex items-center justify-center"></div>

          {/* Blog Content */}
          <article
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
            style={{
              color: '#4C4C4C',
            }}
          />

          {/* Back to Blog Button */}
          <div className="mt-12 pt-8 border-t border-[#E5E7EB]">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-[#004BFF] hover:text-[#0033CC] transition-colors font-medium group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              <span>Back to All Blogs</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetailPage;
