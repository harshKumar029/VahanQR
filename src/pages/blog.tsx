import { Link } from 'react-router-dom';
import GrayHero from '@/components/reusable/grayHero';

// Demo blog data
const blogPosts = [
  {
    id: 1,
    title: 'How Vehicle QR Tags Are Revolutionizing Parking Management',
    excerpt:
      'Discover how QR tags are transforming the way we manage parking spaces and improve communication between vehicle owners and property managers.',
    author: 'VahanQr Team',
    date: '2024-01-15',
    category: 'Technology',
    image: '/images/blog/blog-1.jpg',
    readTime: '5 min read',
  },
  {
    id: 2,
    title: 'Privacy First: How Masked Calls Protect Your Personal Information',
    excerpt:
      'Learn about our privacy-first approach and how masked calls ensure your phone number stays private while enabling seamless communication.',
    author: 'VahanQr Team',
    date: '2024-01-10',
    category: 'Privacy',
    image: '/images/blog/blog-2.jpg',
    readTime: '4 min read',
  },
  {
    id: 3,
    title: 'The Future of Smart Parking: Integrating QR Technology',
    excerpt:
      'Explore how smart parking solutions are evolving with QR technology and what this means for urban mobility and convenience.',
    author: 'VahanQr Team',
    date: '2024-01-05',
    category: 'Innovation',
    image: '/images/blog/blog-3.jpg',
    readTime: '6 min read',
  },
  {
    id: 4,
    title: 'Emergency Response: How QR Tags Save Time in Critical Situations',
    excerpt:
      'Real stories of how vehicle QR tags have helped in emergency situations, reducing response times and improving safety outcomes.',
    author: 'VahanQr Team',
    date: '2023-12-28',
    category: 'Safety',
    image: '/images/blog/blog-4.jpg',
    readTime: '7 min read',
  },
  {
    id: 5,
    title: 'Community Management Made Easy: QR Tags for RWAs and Societies',
    excerpt:
      'Discover how residential welfare associations and housing societies are using QR tags to streamline vehicle management and improve resident experience.',
    author: 'VahanQr Team',
    date: '2023-12-20',
    category: 'Community',
    image: '/images/blog/blog-5.jpg',
    readTime: '5 min read',
  },
  {
    id: 6,
    title: 'Weather-Resistant Design: Built for Indian Conditions',
    excerpt:
      'Learn about the durable design of our QR tags, built to withstand extreme weather conditions from scorching summers to heavy monsoons.',
    author: 'VahanQr Team',
    date: '2023-12-15',
    category: 'Product',
    image: '/images/blog/blog-6.jpg',
    readTime: '4 min read',
  },
];

const BlogPage = () => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <GrayHero
        text="Stay updated with the latest insights, tips, and stories about vehicle management and smart parking solutions."
        title="Our Blog"
      />
      <div className="container-custom py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {blogPosts.map((post) => (
            <Link
              key={post.id}
              to={`/blog/${post.id}`}
              className="group bg-white rounded-[32px] border border-[#E5E7EB] overflow-hidden hover:shadow-[0_25px_70px_rgba(15,23,42,0.12)] hover:-translate-y-1 transition-all duration-300"
            >
              {/* Blog Image */}
              <div className="relative h-48 sm:h-56 overflow-hidden bg-gradient-to-br from-[#E7F0FF] to-white">
                <div className="absolute inset-0 flex items-center justify-center"></div>
              </div>

              {/* Blog Content */}
              <div className="p-6 space-y-4">
                {/* Category and Date */}
                <div className="flex items-center justify-between text-sm">
                  <span className="px-3 py-1 rounded-full bg-[#E7F0FF] text-[#004BFF] font-medium">
                    {post.category}
                  </span>
                  <span className="text-[#6B7280]">{post.readTime}</span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-[#0D1B4C] group-hover:text-[#004BFF] transition-colors line-clamp-2">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-[#4C4C4C] text-sm leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Author and Date */}
                <div className="flex items-center justify-between pt-2 border-t border-[#E5E7EB]">
                  <span className="text-sm text-[#6B7280]">{post.author}</span>
                  <span className="text-sm text-[#6B7280]">{formatDate(post.date)}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
