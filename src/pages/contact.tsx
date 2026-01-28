import React, { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { Twitter, Linkedin, Instagram } from 'lucide-react';
import ContactImage from '../assets/images/contact/contact.png';

interface FormData {
  name: string;
  email: string;
  message: string;
}

export default function ContactComponent() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>): void => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  const imageVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  };

  return (
    <div className="min-h-screen mt-20 bg-white flex items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full border md:border-2 border-zinc-100 p-5 shadow-sm shadow-blue-200 rounded-xl max-w-5xl"
      >
        <div className="flex flex-col md:flex-row justify-between">
          {/* Left Section - Contact Form */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex-1"
          >
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl mb-6"
              style={{ color: '#212121' }}
            >
              Contact Us
            </motion.h1>
            <motion.p
              variants={itemVariants}
              className="mb-12 text-sm"
              style={{ color: '#666666' }}
            >
              Please feel free to contact us and we
              <br />
              will get back to you as soon as we can.
            </motion.p>

            <div className="space-y-8">
              <motion.div variants={itemVariants}>
                <label className="block text-sm mb-3" style={{ color: '#212121' }}>
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b py-3 focus:outline-none transition-colors"
                  style={{ borderColor: '#e5e7eb', color: '#212121' }}
                  onFocus={(e: React.FocusEvent<HTMLInputElement>) =>
                    (e.target.style.borderColor = '#004BFF')
                  }
                  onBlur={(e: React.FocusEvent<HTMLInputElement>) =>
                    (e.target.style.borderColor = '#e5e7eb')
                  }
                />
              </motion.div>

              <motion.div variants={itemVariants}>
                <label className="block text-sm mb-3" style={{ color: '#212121' }}>
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-transparent border-b py-3 focus:outline-none transition-colors"
                  style={{ borderColor: '#e5e7eb', color: '#212121' }}
                  onFocus={(e: React.FocusEvent<HTMLInputElement>) =>
                    (e.target.style.borderColor = '#004BFF')
                  }
                  onBlur={(e: React.FocusEvent<HTMLInputElement>) =>
                    (e.target.style.borderColor = '#e5e7eb')
                  }
                />
              </motion.div>

              <motion.div variants={itemVariants}>
                <label className="block text-sm mb-3" style={{ color: '#212121' }}>
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={1}
                  className="w-full bg-transparent border-b py-3 focus:outline-none transition-colors resize-none"
                  style={{ borderColor: '#e5e7eb', color: '#212121' }}
                  onFocus={(e: React.FocusEvent<HTMLTextAreaElement>) =>
                    (e.target.style.borderColor = '#004BFF')
                  }
                  onBlur={(e: React.FocusEvent<HTMLTextAreaElement>) =>
                    (e.target.style.borderColor = '#e5e7eb')
                  }
                />
              </motion.div>

              <motion.button
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSubmit}
                className="w-full text-white py-3 transition-colors mt-8"
                style={{ backgroundColor: '#004BFF' }}
                onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) =>
                  (e.currentTarget.style.backgroundColor = '#0041dd')
                }
                onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) =>
                  (e.currentTarget.style.backgroundColor = '#004BFF')
                }
              >
                Send
              </motion.button>
            </div>
          </motion.div>

          {/* Right Section - Contact Info */}
          <div className="flex md:flex-col flex-1 items-center justify-between">
            <motion.img
              variants={imageVariants}
              initial="hidden"
              animate="visible"
              className="w-1/2 md:w-full hidden sm:block max-h-[300px] max-w-[300px] min-h-[120px]"
              src={ContactImage}
              alt="Contact"
            />

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col md:mt-0 mt-8 items-center justify-center"
            >
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="mb-10"
              >
                <h3 className="text-base mb-3" style={{ color: '#212121' }}>
                  Visit us
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#666666' }}>
                  263 Homebush Road
                  <br />
                  Strathfield South 2136
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="mb-12"
              >
                <h3 className="text-base mb-3" style={{ color: '#212121' }}>
                  Talk to us
                </h3>
                <p className="text-sm mb-1" style={{ color: '#666666' }}>
                  +61 421 367 968
                </p>
                <p className="text-sm" style={{ color: '#666666' }}>
                  helen@helenavam.com
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="flex gap-5"
              >
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="transition-colors"
                  style={{ color: '#212121' }}
                  onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) =>
                    (e.currentTarget.style.color = '#004BFF')
                  }
                  onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) =>
                    (e.currentTarget.style.color = '#212121')
                  }
                >
                  <Twitter size={18} />
                </motion.a>
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="transition-colors"
                  style={{ color: '#212121' }}
                  onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) =>
                    (e.currentTarget.style.color = '#004BFF')
                  }
                  onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) =>
                    (e.currentTarget.style.color = '#212121')
                  }
                >
                  <Linkedin size={18} />
                </motion.a>
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="transition-colors"
                  style={{ color: '#212121' }}
                  onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) =>
                    (e.currentTarget.style.color = '#004BFF')
                  }
                  onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) =>
                    (e.currentTarget.style.color = '#212121')
                  }
                >
                  <Instagram size={18} />
                </motion.a>
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="transition-colors"
                  style={{ color: '#212121' }}
                  onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) =>
                    (e.currentTarget.style.color = '#004BFF')
                  }
                  onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) =>
                    (e.currentTarget.style.color = '#212121')
                  }
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </motion.a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
