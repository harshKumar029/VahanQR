import googleBlue from '@/assets/images/socialIcon/googleBlue.svg';
import facebook from '@/assets/images/socialIcon/facebook.svg';
import apple from '@/assets/images/socialIcon/apple.svg';
import x from '@/assets/images/socialIcon/x.svg';
import googleRed from '@/assets/images/socialIcon/googleRed.svg';
import microsoft from '@/assets/images/socialIcon/microsoft.svg';
import { Link } from 'react-router-dom';
const socialIcon = [
  { icon: facebook, route: '/', name: 'facebook' },
  { icon: microsoft, route: '/', name: 'microsoft' },
  { icon: apple, route: '/', name: 'apple' },
  { icon: googleRed, route: '/', name: 'googleRed' },
  { icon: x, route: '/', name: 'x' },
];

const CommentsTab = () => {
  return (
    <div className="container-custom mt-10">
      <div className="flex flex-row justify-between">
        <p>0 Comments</p>
        <Link to={'/login'}>
          <p className="px-3 py-0.5 border border-blue-500 rounded-lg text-blue-500 hover:scale-105 shadow-sm cursor-pointer">
            Login
          </p>
        </Link>
      </div>
      <div className="flex flex-col items-start sm:flex-row  gap-5 mt-5">
        <img src={googleBlue} loading="lazy" className="max-h-20 max-w-[20]" />
        <textarea
          placeholder="Start the discussion "
          className="p-10 w-full h-[150px] border border-[#4F4F4F] rounded-[26px]"
        />
      </div>
      <div className="flex flex-col md:flex-row gap-5 mt-8">
        <div className="flex flex-row items-center gap-2">
          {socialIcon.map((icon, i) => (
            <Link key={i} to={icon.route}>
              <p
                className={`h-[46px] w-[46px]  flex items-center justify-center ${icon.name === 'googleRed' || icon.name === 'facebook' ? 'p-0' : 'p-[12px]'} ${icon.name === 'x' ? 'bg-black' : 'bg-[#EDEDED]'} rounded-full`}
              >
                <img loading="lazy" src={icon.icon} />
              </p>
            </Link>
          ))}
        </div>
        <input
          placeholder="Name"
          className="h-[60px] pl-5 w-full border border-[#4A4A4A] text-[#4A4A4A] font-[Inter Sans] rounded-[15px]"
        />
      </div>
    </div>
  );
};

export default CommentsTab;
