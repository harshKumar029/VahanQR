import ReturnRefundPolicy from '@/components/Refund/returnRefundPolicy';
import GrayHero from '@/components/reusable/grayHero';

const text: string = 'Return and Refund policy';
const RefundPolicyPage = () => {
  return (
    <div className="mb-20">
      <GrayHero text={text} title={null} />
      <ReturnRefundPolicy />
    </div>
  );
};

export default RefundPolicyPage;
