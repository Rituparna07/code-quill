import React from 'react';
import { FaCheckCircle } from 'react-icons/fa';
import { motion } from 'framer-motion';

// === Animation Variants ===
const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const staggerList = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
};

// === Terms Data ===
const terms = [
  {
    title: 'Acceptance of services',
    content:
      'Our Company offers information on various financial services and loan facilities available with us. Thus, you authorize us to share your private info with our group companies and other third parties. By this agreement, you agree to receive emails or SMS from the company itself or its third-party vendors regarding any service or other updates of the same niche.',
  },
  {
    title: 'License and website access',
    content:
      'The Company is providing you the limited use of the website and the associated services. By using this website for anything, you agree that you will not use it for any sort of commercial activity or making any transaction which is fraudulent.',
  },
  {
    title: 'Registration',
    content:
      'By registering with us, we assure you that you are a person having a legal age and that you follow all the laws and regulations within the boundaries of this nation. You agree that you will surely take care of the confidentiality of the password which you generate with us.',
  },
  {
    title: 'Eligibility',
    content:
      'You declare that you are the citizen of India above 18 years of age and you follow the provisions of the Indian Contracts Act, 1872.',
  },
  {
    title: 'Content Submitted',
    content:
      'You will be solely responsible for the content you have posted on our company’s website. It is the company’s sole discretion to include that data or information in the service. It is you who will be responsible for any type of violation of the company’s policy if you fill the wrong data.',
  },
  {
    title: 'Third-party link',
    content:
      'Since this website may offer links for third party websites. However, we are very clear that the company is not responsible for any type of information you get on those websites and your interaction with the third party is at your own risk. We are not bound to compensate for any fraud which may happen to you with the third party.',
  },
  {
    title: 'Warranty Disclaimer',
    content:
      'You hereby agree with us that access to the website’s information and services is at your own risk and we make no warranty for the services and products offered by the third party from their websites. Thus, we are very clear in this stand to avoid any misconception in the future.',
  },
  {
    title: 'Additional Conditions',
    content:
      'The Company reserves the right to make any change to the content of the website, its privacy policy, and regulations at any time. Even we have a right to suspend or discontinue any service by giving proper notice to you anytime without any obstruction and you have to abide by them.',
  },
];

// === Header Section ===
const PrivacyPolicyHeader = () => {
  return (
    <div
      className="relative flex flex-col items-center justify-center px-4 py-24 text-center text-white"
      style={{
        backgroundImage: `url('https://img.freepik.com/free-photo/privacy-policy-concept-lock-keyboard_53876-123865.jpg')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 z-0 bg-black/50"></div>

      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
        className="relative z-10 font-serif text-4xl font-bold tracking-wide md:text-5xl"
      >
        Privacy Policy
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
        className="relative z-10 max-w-xl mt-3 text-sm font-light text-white md:text-base"
      >
        Know your rights, data usage, and how we keep your information secure.
      </motion.p>
    </div>
  );
};

// === Main Component ===
const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-white">
      <PrivacyPolicyHeader />

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-4xl px-4 py-12 mx-auto"
      >
        <h2 className="mb-6 text-2xl font-semibold text-gray-800">Terms of Use:</h2>

        <p className="mb-4 text-gray-600">
          This agreement basically tells about the terms and conditions to use the website loanportel.in. This agreement is basically a digital contract that comes under the IT Act, 2000, and doesn’t need any sort of physical or digital signatures.
        </p>
        <p className="mb-6 text-gray-600">
          By accessing this website or entering any of your personal information, you are bound by these terms of Use.
          You are advised to keep visiting this page to get the latest updates for terms of use as we will keep on changing these with time.
        </p>

        <h3 className="mb-4 text-xl font-semibold text-gray-700">Please read these terms and conditions:</h3>

        <motion.ul
          variants={staggerList}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-6"
        >
          {terms.map((term, idx) => (
            <motion.li key={idx} variants={fadeUp} className="flex items-start gap-3">
              <FaCheckCircle className="mt-1 text-green-500 shrink-0" />
              <div>
                <p className="font-semibold text-gray-800">{term.title}</p>
                <p className="text-gray-600">{term.content}</p>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
    </div>
  );
};

export default PrivacyPolicy;
