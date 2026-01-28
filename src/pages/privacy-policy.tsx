import Policy from '@/components/privacyPolicy';
import GrayHero from '@/components/reusable/grayHero';

const PrivacyPolicypage = () => {
  return (
    <div className=" mb-12">
      <GrayHero title={null} text={'Privacy Policy for VahaanQR'} />
      <Policy />
    </div>
  );
};

export default PrivacyPolicypage;
