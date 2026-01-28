import GrayHero from '@/components/reusable/grayHero';
import Updates from '@/components/updates/updates';

const UpdatesPage = () => {
  return (
    <>
      <GrayHero
        text={'We will keep you posted about our News and Updates, Do subscribe.'}
        title={'Vahan QR Updates'}
      />
      <Updates />
    </>
  );
};

export default UpdatesPage;
