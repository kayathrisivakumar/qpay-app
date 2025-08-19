import '../assets/css/home.css';
import qpBannerImage from '../assets/img/bill-payment.png';
import qpQrLarge from '../assets/img/qr_large.png';
import PaymentSection from '../components/PaymentSection';
import StatCard from '../components/StatCard';
import TransactionSection from '../components/TransactionSection';
import Banner from '../components/Banner';
import { useNavigate } from 'react-router-dom';

function Home() {

  const navigate = useNavigate();

  const paymentSections = [
    {
      title: 'Profile',
      description: 'Complete your Profile',
      showProgress: true,
      percentage: 30,
      listItems: ['Personal KYC', 'Company KYC', 'Onboarding details'],
      button: "Next"
    },
    {
      title: 'QR',
      description: 'QR code',
      image: qpQrLarge,
      listItems: ['Receive Payment', 'Order new QRs', 'Download QR'],
      button: "View More"
    }
  ];

    const statsData = [
    {
      title: '1.5k',
      description: 'Account Holders'
    },
    {
      title: '2.1k',
      description: 'Transactions'
    },
    {
      title: '2.3k',
      description: 'Settlement'
    },
    {
      title: '45k',
      description: 'QR Orders'
    }
  ];



    const transactionData = {
    title: 'TOTAL TRANSACTIONS',
    transactions: [
      {
        name: 'Ibrahim',
        date: '23 Oct',
        time: '09:15 AM',
        amount: '90',
      },
      {
        name: 'Ibrahim',
        date: '23 Oct',
        time: '09:15 AM',
        amount: '90',
      },
      {
        name: 'Ibrahim',
        date: '23 Oct',
        time: '09:15 AM',
        amount: '90',
      },
    ],
    actionButton: 'View All'
  };

  const settlementData = {
    title: 'SETTLEMENT',
    transactions: [
      {
        name: 'Ibrahim',
        date: '23 Oct',
        time: '09:15 AM',
        amount: '90',
      },
      {
        name: 'Ibrahim',
        date: '23 Oct',
        time: '09:15 AM',
        amount: '90',
      },
      {
        name: 'Ibrahim',
        date: '23 Oct',
        time: '09:15 AM',
        amount: '90',
      },
    ],
    actionButton: 'Settle Now'
  };

    const bannerData = {
    title: 'Pay ₹1/month*',
    titleSpan: 'for the QPay POS Device',
    subtitle: 'One device for accepting all modes of payments',
    buttonText: 'Download App Now!',
    image: qpBannerImage,
    imageAlt: 'QPay POS Device'
  };


  return (
    <div className="qp_dashboard_container">
      {/* banner Section */}
      <Banner {...bannerData} />

      {/* Statistics Section */}
      <div className="qp_stats_section">
        {statsData.map((stat, index) => (
          <StatCard 
            key={index}
            {...stat}
          />
        ))}
      </div>

      {/* Payment Sections */}
      <div className='qp_payment_container'>
        {paymentSections.map((section, index) => (
          <PaymentSection 
            key={index}
            {...section}
            onButtonClick={
        section.title === 'QR'
          ? () => navigate('/qr')
          : undefined
      }
          />
        ))}
      </div>

      <div className="qp_transaction_container">
        <TransactionSection  
          {...settlementData} 
          onButtonClick={() => navigate('/history')}
        />
        <TransactionSection {...transactionData} />
        
      </div>
    </div>

  
  );
}

export default Home;
