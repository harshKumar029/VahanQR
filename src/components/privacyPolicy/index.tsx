import type { Section, SectionBlock } from '@/constant/types/privacy-policy';
import React from 'react';

const sections: Section[] = [
  {
    title: 'Privacy Policy for VahaanQR',
    content: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
      'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit',
      {
        type: 'subtitle',
        text: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo',
      },
    ],
  },
  {
    title: 'Consent',
    content: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ',
    ],
  },
  {
    title: 'Information we collect',
    content: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi',
    ],
  },
  {
    title: 'How we use your information',
    content: [
      'We use the information we collect in various ways, including to:',
      {
        type: 'list',
        items: [
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
          'Lorem ipsum dolor sit amet, consectetur adipiscing elit',
        ],
      },
    ],
  },
  {
    title: 'Log Files',
    content: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris',
    ],
  },
  {
    title: 'Cookies and Web Beacons',
    content: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore',
    ],
  },
  {
    title: 'Advertising Partners Privacy Policies',
    content: ['Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do'],
  },
];

const renderBlock = (block: SectionBlock, i: number) => {
  if (typeof block === 'string') {
    return (
      <p key={i} className="mt-8 font-[DM Sans] font-medium text-[#222222] text-lg">
        {block}
      </p>
    );
  }
  if (block.type === 'subtitle') {
    return (
      <p key={i} className="mt-8 font-[DM Sans] font-bold text-[#222222] text-2xl">
        {block.text}
      </p>
    );
  }
  if (block.type === 'list') {
    return (
      <ul
        key={i}
        className="list-disc list-inside mt-8 font-[DM Sans] font-medium text-[#222222] text-lg"
      >
        {block.items.map((item, j) => (
          <li key={j}>{item}</li>
        ))}
      </ul>
    );
  }
  return null;
};

const Policy: React.FC = () => {
  return (
    <div className="mx-auto px-5 max-w-6xl mt-20 ">
      {sections.map((section, idx) => (
        <div key={idx}>
          <p
            className={`font-[DM Sans] ${
              idx === 0 ? 'font-semibold text-[36px]' : 'mt-14 font-semibold text-[36px]'
            }`}
          >
            {section.title}
          </p>
          {section.content.map((block, i) => renderBlock(block, i))}
        </div>
      ))}
    </div>
  );
};

export default Policy;
