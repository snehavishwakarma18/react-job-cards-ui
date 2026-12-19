import './App.css';
import Card from './components/Card';

function App() {
  return (
    <div className="card-container">
    <Card
      logo="https://upload.wikimedia.org/wikipedia/commons/d/de/Amazon_icon.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=originalzon"
      company="Amazon"
      days="2 days ago"
      role="Software Engineer"  
      price="$1000"
      location="Mumbai, India"
    />  
    
    <Card
  logo="https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Google_Favicon_2025.svg/250px-Google_Favicon_2025.svg.png?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail"
  company="Google"
  days="1 day ago"
  role="Data Scientist"
  price="$1200/hr"
  location="Bangalore, India"
/>

<Card
  logo="https://static.vecteezy.com/system/resources/previews/027/127/592/non_2x/microsoft-logo-microsoft-icon-transparent-free-png.png"
  company="Microsoft"
  days="3 days ago"
  role="Product Manager"
  price="$1100/hr"
  location="Hyderabad, India"
/>

<Card
  logo="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"
  company="Apple"
  days="5 days ago"
  role="UI/UX Designer"
  price="$1500/hr"
  location="Mumbai, India"
/>

<Card
  logo="https://rankexdigital.com/wp-content/uploads/2024/08/TCS-logo.jpg"
  company="TCS"
  days="2 days ago"
  role="Cloud Architect"
  price="$1000/hr"
  location="Pune, India"
/>

<Card
  logo="https://download.logo.wine/logo/IBM/IBM-Logo.wine.png"
  company="IBM"
  days="4 days ago"
  role="DevOps Engineer"
  price="$1300/hr"
  location="Bangalore, India"
/>

<Card
  logo="https://crystalpng.com/wp-content/uploads/2024/09/Accenture-Logo.png"
  company="Accenture"
  days="6 days ago"
  role="Cybersecurity Analyst"
  price="$950/hr"
  location="Gurgaon, India"
/>

<Card
  logo="https://icon2.cleanpng.com/20180614/ccp/kisspng-amazon-relational-database-service-oracle-corporat-5b23119d286878.8398825515290249251655.jpg"
  company="Oracle"
  days="1 day ago"
  role="Machine Learning Engineer"
  price="$1400/hr"
  location="Hyderabad, India"
/>

<Card
  logo="https://kwx34f0sv48hjozz.public.blob.vercel-storage.com/social-banner/cisco.com/fad570dbf42a598e45df5aa4de9cbde1.jpeg"
  company="Cisco"
  days="3 days ago"
  role="Business Analyst"
  price="$1050/hr"
  location="Mumbai, India"
/>

<Card
  logo="https://images.seeklogo.com/logo-png/40/2/deloitte-logo-png_seeklogo-407173.png"
  company="Deloitte"
  days="7 days ago"
  role="Digital Marketing Manager"
  price="$900/hr"
  location="Pune, India"
/>
    
</div>
    
  );
}

export default App;